from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List, Optional
from app.database import get_db
from app.models import ChatSession, ChatMessage, QueryLog, Feedback, User
from app.schemas import QueryRequest, ChatMessageOut, ChatSessionOut, FeedbackCreate
from app.services.auth_service import get_current_user
from app.services.rag_service import RAGService

router = APIRouter(prefix="/api/chat", tags=["Chat"])

@router.get("/sessions", response_model=List[ChatSessionOut])
def get_chat_sessions(db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    sessions = db.query(ChatSession).filter(ChatSession.user_id == current_user.id).order_by(ChatSession.updated_at.desc()).all()
    return sessions

@router.get("/sessions/{session_id}", response_model=ChatSessionOut)
def get_session_history(session_id: int, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    session = db.query(ChatSession).filter(ChatSession.id == session_id, ChatSession.user_id == current_user.id).first()
    if not session:
        raise HTTPException(status_code=404, detail="Chat session not found")
    return session

@router.post("/query", response_model=ChatMessageOut)
def process_chat_query(req: QueryRequest, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    # 1. Resolve or Create Chat Session
    session = None
    if req.session_id:
        session = db.query(ChatSession).filter(ChatSession.id == req.session_id, ChatSession.user_id == current_user.id).first()
        
    if not session:
        title = req.query[:30] + ("..." if len(req.query) > 30 else "")
        session = ChatSession(
            title=title,
            workspace_id=req.workspace_id,
            user_id=current_user.id
        )
        db.add(session)
        db.commit()
        db.refresh(session)

    # 2. Record User Message
    user_msg = ChatMessage(
        session_id=session.id,
        sender="user",
        content=req.query
    )
    db.add(user_msg)
    db.commit()

    # 3. Execute RAG Pipeline
    rag_result = RAGService.generate_rag_response(req.query, req.workspace_id)

    # 4. Save AI Response Message
    ai_msg = ChatMessage(
        session_id=session.id,
        sender="ai",
        content=rag_result["answer"],
        reasoning_steps=rag_result["reasoning_steps"],
        citations=rag_result["citations"],
        confidence_score=rag_result["confidence_score"],
        follow_ups=rag_result["follow_ups"]
    )
    db.add(ai_msg)

    # 5. Log Query Metrics
    q_log = QueryLog(
        user_id=current_user.id,
        query_text=req.query,
        workspace_id=req.workspace_id,
        confidence_score=rag_result["confidence_score"]
    )
    db.add(q_log)

    db.commit()
    db.refresh(ai_msg)

    return ai_msg

@router.post("/feedback")
def submit_feedback(fb: FeedbackCreate, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    msg = db.query(ChatMessage).filter(ChatMessage.id == fb.message_id).first()
    if not msg:
        raise HTTPException(status_code=404, detail="Message not found")
        
    existing = db.query(Feedback).filter(Feedback.message_id == fb.message_id, Feedback.user_id == current_user.id).first()
    if existing:
        existing.rating = fb.rating
        existing.comment = fb.comment
    else:
        new_fb = Feedback(
            message_id=fb.message_id,
            user_id=current_user.id,
            rating=fb.rating,
            comment=fb.comment
        )
        db.add(new_fb)
    db.commit()
    return {"message": "Feedback recorded successfully"}
