from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from app.database import get_db
from app.models import Workspace, Document, User
from app.schemas import WorkspaceCreate, WorkspaceOut
from app.services.auth_service import get_current_user

router = APIRouter(prefix="/api/workspaces", tags=["Workspaces"])

@router.get("", response_model=List[WorkspaceOut])
def get_workspaces(db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    workspaces = db.query(Workspace).all()
    res = []
    for ws in workspaces:
        doc_count = db.query(Document).filter(Document.workspace_id == ws.id).count()
        ws_dict = {
            "id": ws.id,
            "name": ws.name,
            "description": ws.description,
            "color": ws.color,
            "owner_id": ws.owner_id,
            "document_count": doc_count,
            "created_at": ws.created_at
        }
        res.append(ws_dict)
    return res

@router.post("", response_model=WorkspaceOut)
def create_workspace(ws_data: WorkspaceCreate, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    new_ws = Workspace(
        name=ws_data.name,
        description=ws_data.description,
        color=ws_data.color or "#3b82f6",
        owner_id=current_user.id
    )
    db.add(new_ws)
    db.commit()
    db.refresh(new_ws)
    return {
        "id": new_ws.id,
        "name": new_ws.name,
        "description": new_ws.description,
        "color": new_ws.color,
        "owner_id": new_ws.owner_id,
        "document_count": 0,
        "created_at": new_ws.created_at
    }

@router.delete("/{workspace_id}")
def delete_workspace(workspace_id: int, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    ws = db.query(Workspace).filter(Workspace.id == workspace_id).first()
    if not ws:
        raise HTTPException(status_code=404, detail="Workspace not found")
    db.delete(ws)
    db.commit()
    return {"message": "Workspace deleted successfully"}
