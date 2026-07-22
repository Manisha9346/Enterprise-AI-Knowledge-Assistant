import os
import uuid
from typing import List, Dict, Any
import pypdf
import docx

class DocumentProcessor:
    @staticmethod
    def extract_text(file_path: str, file_type: str) -> Dict[str, Any]:
        """
        Extract text content with page metadata based on file extension.
        Returns: { 'pages': [{'page_num': 1, 'text': '...'}], 'total_pages': N }
        """
        pages = []
        file_type = file_type.lower()

        if file_type == "pdf":
            try:
                reader = pypdf.PdfReader(file_path)
                total = len(reader.pages)
                for idx, page in enumerate(reader.pages):
                    text = page.extract_text() or ""
                    pages.append({"page_num": idx + 1, "text": text.strip()})
                return {"pages": pages, "total_pages": total}
            except Exception as e:
                print(f"Error reading PDF {file_path}: {e}")
                pages.append({"page_num": 1, "text": f"Error parsing PDF file: {str(e)}"})
                return {"pages": pages, "total_pages": 1}

        elif file_type in ["docx", "doc"]:
            try:
                doc = docx.Document(file_path)
                full_text = []
                for p in doc.paragraphs:
                    if p.text.strip():
                        full_text.append(p.text.strip())
                text_content = "\n".join(full_text)
                
                # DOCX doesn't have native page numbers easily without rendering, so group into ~1500 char pseudo-pages
                chunk_size = 1500
                doc_pages = []
                for i in range(0, max(1, len(text_content)), chunk_size):
                    page_str = text_content[i:i + chunk_size]
                    doc_pages.append({"page_num": (i // chunk_size) + 1, "text": page_str})
                return {"pages": doc_pages, "total_pages": len(doc_pages)}
            except Exception as e:
                print(f"Error reading DOCX {file_path}: {e}")
                pages.append({"page_num": 1, "text": f"Error parsing DOCX file: {str(e)}"})
                return {"pages": pages, "total_pages": 1}

        else: # plain text TXT
            try:
                with open(file_path, "r", encoding="utf-8", errors="ignore") as f:
                    content = f.read()
                chunk_size = 1500
                txt_pages = []
                for i in range(0, max(1, len(content)), chunk_size):
                    txt_pages.append({"page_num": (i // chunk_size) + 1, "text": content[i:i + chunk_size]})
                return {"pages": txt_pages, "total_pages": len(txt_pages)}
            except Exception as e:
                print(f"Error reading TXT {file_path}: {e}")
                pages.append({"page_num": 1, "text": f"Error parsing TXT file: {str(e)}"})
                return {"pages": pages, "total_pages": 1}

    @staticmethod
    def chunk_document(file_name: str, doc_id: int, extracted_data: Dict[str, Any], chunk_size: int = 500, overlap: int = 80) -> List[Dict[str, Any]]:
        """
        Split extracted pages into overlapping chunks with precise source metadata.
        """
        chunks = []
        chunk_counter = 1

        for page_data in extracted_data.get("pages", []):
            page_num = page_data["page_num"]
            text = page_data["text"]

            if not text:
                continue

            # Overlapping character splitter
            start = 0
            text_len = len(text)

            while start < text_len:
                end = start + chunk_size
                chunk_text = text[start:end]
                
                chunk_item = {
                    "chunk_id": f"doc_{doc_id}_p{page_num}_c{chunk_counter}",
                    "doc_id": doc_id,
                    "file_name": file_name,
                    "page_number": page_num,
                    "text": chunk_text,
                    "char_count": len(chunk_text)
                }
                chunks.append(chunk_item)
                chunk_counter += 1
                start += (chunk_size - overlap)

        return chunks
