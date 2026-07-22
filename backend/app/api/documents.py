import os
import shutil
from fastapi import APIRouter, Depends, HTTPException, UploadFile, File, Form
from sqlalchemy.orm import Session
from typing import List, Optional
from app.config import settings
from app.database import get_db
from app.models import Document, Workspace, User
from app.schemas import DocumentOut
from app.services.auth_service import get_current_user
from app.services.document_processor import DocumentProcessor
from app.services.rag_service import RAGService

router = APIRouter(prefix="/api/documents", tags=["Documents"])

ALLOWED_EXTENSIONS = {"pdf", "docx", "doc", "txt"}

@router.get("", response_model=List[DocumentOut])
def list_documents(workspace_id: Optional[int] = None, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    query = db.query(Document)
    if workspace_id:
        query = query.filter(Document.workspace_id == workspace_id)
    return query.all()

@router.post("/upload", response_model=DocumentOut)
async def upload_document(
    file: UploadFile = File(...),
    workspace_id: int = Form(...),
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    ws = db.query(Workspace).filter(Workspace.id == workspace_id).first()
    if not ws:
        raise HTTPException(status_code=404, detail="Workspace not found")
        
    ext = file.filename.split(".")[-1].lower() if "." in file.filename else ""
    if ext not in ALLOWED_EXTENSIONS:
        raise HTTPException(status_code=400, detail=f"File extension '.{ext}' is not supported. Allowed: {', '.join(ALLOWED_EXTENSIONS)}")

    # Save file
    file_location = os.path.join(settings.UPLOADS_DIR, f"{workspace_id}_{file.filename}")
    with open(file_location, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    file_size = os.path.getsize(file_location)

    # Process Document
    extracted = DocumentProcessor.extract_text(file_location, ext)
    total_pages = extracted.get("total_pages", 1)

    # Create DB Record
    doc_record = Document(
        file_name=file.filename,
        file_type=ext,
        file_path=file_location,
        file_size=file_size,
        workspace_id=workspace_id,
        uploaded_by=current_user.id,
        page_count=total_pages,
        status="processed"
    )
    db.add(doc_record)
    db.commit()
    db.refresh(doc_record)

    # Chunk & Index
    chunks = DocumentProcessor.chunk_document(file.filename, doc_record.id, extracted)
    doc_record.chunk_count = len(chunks)
    
    # Generate auto summary
    first_page_text = extracted.get("pages", [{}])[0].get("text", "") if extracted.get("pages") else ""
    summary_text = f"Document '{file.filename}' containing {total_pages} page(s) and {len(chunks)} chunks. Key excerpt: \"{first_page_text[:160]}...\""
    doc_record.summary = summary_text
    
    db.commit()

    RAGService.add_chunks_to_index(workspace_id, chunks)

    return doc_record

@router.delete("/{document_id}")
def delete_document(document_id: int, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    doc = db.query(Document).filter(Document.id == document_id).first()
    if not doc:
        raise HTTPException(status_code=404, detail="Document not found")
        
    # Remove file from uploads
    if os.path.exists(doc.file_path):
        try:
            os.remove(doc.file_path)
        except Exception:
            pass
            
    RAGService.remove_document_chunks(doc.workspace_id, doc.id)
    db.delete(doc)
    db.commit()
    return {"message": "Document deleted successfully"}
