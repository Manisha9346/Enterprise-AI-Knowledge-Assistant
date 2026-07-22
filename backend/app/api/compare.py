from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database import get_db
from app.models import Document, User
from app.schemas import DocumentCompareRequest, CompareResponse
from app.services.auth_service import get_current_user
from app.services.rag_service import RAGService

router = APIRouter(prefix="/api/documents", tags=["Document Comparison"])

@router.post("/compare", response_model=CompareResponse)
def compare_documents(req: DocumentCompareRequest, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    if not req.document_ids or len(req.document_ids) < 2:
        raise HTTPException(status_code=400, detail="Select at least two documents for comparison.")
        
    docs = db.query(Document).filter(Document.id.in_(req.document_ids)).all()
    if len(docs) < len(req.document_ids):
        raise HTTPException(status_code=404, detail="One or more selected documents could not be found.")

    docs_data = [
        {
            "id": d.id,
            "file_name": d.file_name,
            "file_type": d.file_type,
            "file_size": d.file_size,
            "workspace_id": d.workspace_id,
            "uploaded_by": d.uploaded_by,
            "chunk_count": d.chunk_count,
            "page_count": d.page_count,
            "status": d.status,
            "summary": d.summary,
            "created_at": d.created_at
        } for d in docs
    ]

    comp_result = RAGService.compare_documents(docs_data)

    return {
        "documents": docs_data,
        "similarity_score": comp_result["similarity_score"],
        "summary": comp_result["summary"],
        "common_points": comp_result["common_points"],
        "differences": comp_result["differences"],
        "missing_info": comp_result["missing_info"],
        "matrix": comp_result["matrix"]
    }
