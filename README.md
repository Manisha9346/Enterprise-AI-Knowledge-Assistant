# AI Knowledge Assistant – Enterprise Intelligent Knowledge Management Platform

A modern, full-stack, enterprise-grade AI Knowledge Management System built with **React**, **Tailwind CSS**, **FastAPI**, **ChromaDB**, and **Google Gemini API**.

---

## 🌟 Key Features

1. **Conversational RAG Search**: Ask complex questions in natural language and receive grounded answers synthesized directly from your PDF, DOCX, and TXT files.
2. **Page-Level Source Citations**: Every AI response includes clickable citation badges detailing the exact file name, page number, and vector chunk ID with raw context preview.
3. **Knowledge Workspaces**: Organize enterprise documents into separate project/department domain boundaries with isolated vector storage.
4. **Multi-Document Side-by-Side Comparison**: Select 2 or more contracts or policy files to generate similarity percentage scores, common themes, variance differences, and missing information alerts.
5. **AI Reasoning Process Timeline**: Transparent visual breakdown showing vector retrieval steps, cosine similarity filtering, and LLM answer synthesis.
6. **System Admin Analytics**: Monitor user query volume, response latency (ms), search topic distributions, and thumbs-up/down feedback sentiment.
7. **Future-Ready Suite**: Voice Speech-to-Text / Text-to-Speech (Web Speech API), EasyOCR scanned PDF processor, and LangGraph Knowledge Graph visualizer.

---

## 🛠️ Technology Stack

- **Frontend**: React 19, Vite, Tailwind CSS v4, Lucide React Icons, Axios, React Router v7.
- **Backend**: FastAPI (Python 3.12), SQLAlchemy ORM, Pydantic v2, PyJWT Authentication, PyPDF, python-docx.
- **RAG & AI**: Google Gemini API (`google-generativeai`), ChromaDB / In-Memory TF-IDF Vector Cosine Engine.
- **Relational DB**: SQLite (production ready for PostgreSQL).

---

## 🚀 Quickstart Guide

### 1. Launch Services via `start.bat`
Simply double-click or run:
```cmd
start.bat
```

### 2. Manual Startup

**Backend Server (Port 8000)**:
```bash
cd backend
python -m uvicorn app.main:app --reload --port 8000
```

**Frontend Dev Server (Port 5173)**:
```bash
cd frontend
npm run dev
```

---

## 🔑 Demo Account Logins

- **System Admin**:
  - Email: `admin@enterprise.ai`
  - Password: `admin123`
- **Standard User**:
  - Email: `user@enterprise.ai`
  - Password: `user123`

*(You can also use the **Instant Quick Login** buttons on the Login page!)*

---

## 🌐 API Documentation

Interactive Swagger API docs available at: `http://127.0.0.1:8000/docs`
