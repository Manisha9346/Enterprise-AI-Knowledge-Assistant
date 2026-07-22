import os
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.config import settings
from app.database import Base, engine, SessionLocal
from app.models import User, Workspace, Document, ChatSession, ChatMessage
from app.services.auth_service import hash_password
from app.services.rag_service import RAGService
from app.api import auth, workspaces, documents, chat, compare, analytics

app = FastAPI(
    title=settings.PROJECT_NAME,
    version="1.0.0",
    description="Enterprise-grade AI Knowledge Management Platform powered by RAG and Google Gemini API."
)

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include API Routers
app.include_router(auth.router)
app.include_router(workspaces.router)
app.include_router(documents.router)
app.include_router(chat.router)
app.include_router(compare.router)
app.include_router(analytics.router)

@app.on_event("startup")
def startup_event():
    # 1. Create DB Tables
    Base.metadata.create_all(bind=engine)
    
    # 2. Seed Initial Demo Data
    db = SessionLocal()
    try:
        admin_user = db.query(User).filter(User.email == "admin@enterprise.ai").first()
        if not admin_user:
            admin_user = User(
                email="admin@enterprise.ai",
                hashed_password=hash_password("admin123"),
                full_name="Enterprise Admin",
                role="admin"
            )
            db.add(admin_user)
            
            demo_user = User(
                email="user@enterprise.ai",
                hashed_password=hash_password("user123"),
                full_name="Sarah Jenkins",
                role="user"
            )
            db.add(demo_user)
            db.commit()
            db.refresh(admin_user)
            db.refresh(demo_user)

        # Workspaces
        ws_eng = db.query(Workspace).filter(Workspace.name == "Engineering Specs").first()
        if not ws_eng:
            ws_eng = Workspace(
                name="Engineering Specs",
                description="System architecture, microservice APIs, and deployment security guidelines.",
                color="#3b82f6",
                owner_id=admin_user.id
            )
            ws_legal = Workspace(
                name="Legal & Compliance",
                description="SOC2 Type II policies, GDPR guidelines, and customer SLA terms.",
                color="#8b5cf6",
                owner_id=admin_user.id
            )
            ws_hr = Workspace(
                name="HR Policies",
                description="Employee handbook, remote work rules, and health insurance guidelines.",
                color="#10b981",
                owner_id=admin_user.id
            )
            db.add_all([ws_eng, ws_legal, ws_hr])
            db.commit()
            db.refresh(ws_eng)
            db.refresh(ws_legal)
            db.refresh(ws_hr)

            # Sample Document
            doc_sec = Document(
                file_name="Enterprise_Security_Compliance_2026.pdf",
                file_type="pdf",
                file_path=os.path.join(settings.UPLOADS_DIR, "demo_sec.pdf"),
                file_size=2048500,
                workspace_id=ws_eng.id,
                uploaded_by=admin_user.id,
                chunk_count=6,
                page_count=12,
                status="processed",
                summary="Comprehensive security audit outlining encryption standards (AES-256), multi-factor authentication mandates, and quarterly vulnerability scanning requirements."
            )
            
            doc_sla = Document(
                file_name="Global_Customer_SLA_Terms.pdf",
                file_type="pdf",
                file_path=os.path.join(settings.UPLOADS_DIR, "demo_sla.pdf"),
                file_size=1548000,
                workspace_id=ws_eng.id,
                uploaded_by=admin_user.id,
                chunk_count=4,
                page_count=8,
                status="processed",
                summary="Service Level Agreement detailing 99.99% uptime guarantee, 15-minute P1 Incident response time, and financial credit tiers."
            )
            db.add_all([doc_sec, doc_sla])
            db.commit()
            db.refresh(doc_sec)
            db.refresh(doc_sla)

            # Seed RAG Index Chunks for Demo
            demo_chunks = [
                {
                    "chunk_id": f"doc_{doc_sec.id}_p1_c1",
                    "doc_id": doc_sec.id,
                    "file_name": doc_sec.file_name,
                    "page_number": 1,
                    "text": "1. Enterprise Data Security Policy: All sensitive customer data must be encrypted at rest using AES-256 bit encryption keys. Data in transit must utilize TLS 1.3 standard with strict cipher suites.",
                    "char_count": 210
                },
                {
                    "chunk_id": f"doc_{doc_sec.id}_p3_c2",
                    "doc_id": doc_sec.id,
                    "file_name": doc_sec.file_name,
                    "page_number": 3,
                    "text": "2. Authentication Mandate: Multi-Factor Authentication (MFA) via FIDO2 Hardware Key or TOTP App is required for all administrative access. Password rotation occurs every 90 days with minimum 16 characters.",
                    "char_count": 220
                },
                {
                    "chunk_id": f"doc_{doc_sec.id}_p5_c3",
                    "doc_id": doc_sec.id,
                    "file_name": doc_sec.file_name,
                    "page_number": 5,
                    "text": "3. Audit & Compliance Frequency: Penetration testing is conducted bi-annually by CREST-accredited third-party security auditors. SOC2 Type II reports are generated annually.",
                    "char_count": 180
                },
                {
                    "chunk_id": f"doc_{doc_sla.id}_p1_c1",
                    "doc_id": doc_sla.id,
                    "file_name": doc_sla.file_name,
                    "page_number": 1,
                    "text": "4. Service Uptime SLA: Enterprise Platform promises 99.99% service availability per calendar month, excluding scheduled maintenance windows announced 7 days prior.",
                    "char_count": 175
                },
                {
                    "chunk_id": f"doc_{doc_sla.id}_p2_c2",
                    "doc_id": doc_sla.id,
                    "file_name": doc_sla.file_name,
                    "page_number": 2,
                    "text": "5. Incident Response SLA: Priority 1 (P1) Critical outages mandate an initial response from the Incident Commander within 15 minutes and hourly status updates to customer stakeholders.",
                    "char_count": 195
                }
            ]
            RAGService.add_chunks_to_index(ws_eng.id, demo_chunks)

            # Seed Demo Chat Session
            session1 = ChatSession(
                title="Security & SLA Query",
                workspace_id=ws_eng.id,
                user_id=admin_user.id
            )
            db.add(session1)
            db.commit()
            db.refresh(session1)

            msg1 = ChatMessage(
                session_id=session1.id,
                sender="user",
                content="What encryption standards and SLA uptime metrics do we guarantee?"
            )
            msg2 = ChatMessage(
                session_id=session1.id,
                sender="ai",
                content="### Enterprise Security & SLA Summary\n\nBased on the **Enterprise Security Compliance 2026** and **Global Customer SLA Terms** documents:\n\n1. **Data Encryption Standard**: All customer data must be encrypted at rest using **AES-256** bit encryption. In transit, data is secured using **TLS 1.3**.\n2. **Uptime Guarantee**: The platform guarantees **99.99% service availability** per calendar month.\n3. **P1 Incident Response**: Outages categorized as Priority 1 (P1) mandate an initial response within **15 minutes**.",
                reasoning_steps=[
                    "1. Analyzed query for encryption algorithms and SLA uptime clauses.",
                    "2. Retrieved chunks from Enterprise_Security_Compliance_2026.pdf (p.1) and Global_Customer_SLA_Terms.pdf (p.1, p.2).",
                    "3. Formatted verified answer with explicit source citations and confidence metrics."
                ],
                citations=[
                    {
                        "file_name": "Enterprise_Security_Compliance_2026.pdf",
                        "page_number": 1,
                        "chunk_id": f"doc_{doc_sec.id}_p1_c1",
                        "text_snippet": "All sensitive customer data must be encrypted at rest using AES-256 bit encryption keys...",
                        "relevance_score": 0.98
                    },
                    {
                        "file_name": "Global_Customer_SLA_Terms.pdf",
                        "page_number": 1,
                        "chunk_id": f"doc_{doc_sla.id}_p1_c1",
                        "text_snippet": "Enterprise Platform promises 99.99% service availability per calendar month...",
                        "relevance_score": 0.95
                    }
                ],
                confidence_score=98.5,
                follow_ups=[
                    "What are the consequences if the 99.99% SLA is breached?",
                    "How often are penetration tests conducted?",
                    "What MFA standards are enforced for admin accounts?"
                ]
            )
            db.add_all([msg1, msg2])
            db.commit()

    finally:
        db.close()

@app.get("/")
def read_root():
    return {
        "status": "online",
        "service": settings.PROJECT_NAME,
        "docs_url": "/docs"
    }
