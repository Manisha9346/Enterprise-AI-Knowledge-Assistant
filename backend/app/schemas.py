from pydantic import BaseModel, EmailStr
from typing import List, Optional, Any
from datetime import datetime

# Auth Schemas
class UserRegister(BaseModel):
    email: str
    password: str
    full_name: str
    role: Optional[str] = "user"

class UserLogin(BaseModel):
    email: str
    password: str

class Token(BaseModel):
    access_token: str
    token_type: str
    user: "UserOut"

class UserOut(BaseModel):
    id: int
    email: str
    full_name: str
    role: str
    created_at: datetime

    class Config:
        from_attributes = True

# Workspace Schemas
class WorkspaceCreate(BaseModel):
    name: str
    description: Optional[str] = None
    color: Optional[str] = "#3b82f6"

class WorkspaceOut(BaseModel):
    id: int
    name: str
    description: Optional[str] = None
    color: str
    owner_id: int
    document_count: Optional[int] = 0
    created_at: datetime

    class Config:
        from_attributes = True

# Document Schemas
class DocumentOut(BaseModel):
    id: int
    file_name: str
    file_type: str
    file_size: int
    workspace_id: int
    uploaded_by: int
    chunk_count: int
    page_count: int
    status: str
    summary: Optional[str] = None
    created_at: datetime

    class Config:
        from_attributes = True

# Citation Schema
class CitationItem(BaseModel):
    file_name: str
    page_number: int
    chunk_id: str
    text_snippet: str
    relevance_score: float

# Chat Schemas
class QueryRequest(BaseModel):
    query: str
    workspace_id: Optional[int] = None
    session_id: Optional[int] = None

class ChatMessageOut(BaseModel):
    id: int
    session_id: int
    sender: str
    content: str
    reasoning_steps: Optional[List[str]] = None
    citations: Optional[List[CitationItem]] = None
    confidence_score: Optional[float] = 95.0
    follow_ups: Optional[List[str]] = None
    created_at: datetime

    class Config:
        from_attributes = True

class ChatSessionOut(BaseModel):
    id: int
    title: str
    workspace_id: Optional[int] = None
    created_at: datetime
    updated_at: datetime
    messages: Optional[List[ChatMessageOut]] = []

    class Config:
        from_attributes = True

# Feedback Schema
class FeedbackCreate(BaseModel):
    message_id: int
    rating: str # "positive", "negative"
    comment: Optional[str] = None

# Document Compare Schemas
class DocumentCompareRequest(BaseModel):
    document_ids: List[int]

class CompareMatrixItem(BaseModel):
    topic: str
    details: List[dict] # {doc_id, doc_name, text}

class CompareResponse(BaseModel):
    documents: List[DocumentOut]
    similarity_score: float
    summary: str
    common_points: List[str]
    differences: List[str]
    missing_info: List[str]
    matrix: List[CompareMatrixItem]

# Analytics Schemas
class AnalyticsOut(BaseModel):
    total_users: int
    total_documents: int
    total_queries: int
    total_workspaces: int
    avg_confidence_score: float
    avg_response_time_ms: int
    most_searched_topics: List[dict]
    user_activity: List[dict]
    feedback_stats: dict
