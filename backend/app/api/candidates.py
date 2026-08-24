import json
from fastapi import APIRouter, Depends, File, UploadFile, HTTPException
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.core.config import MAX_UPLOAD_MB
from app.models.candidate import Candidate
from app.schemas.candidate import CandidateOut
from app.services.pdf_parser import extract_text_from_pdf
from app.services.resume_extractor import extract_resume

router = APIRouter(prefix="/api/candidates", tags=["candidates"])

@router.post("/upload", response_model=list[CandidateOut])
async def upload_candidates(files: list[UploadFile] = File(...), db: Session = Depends(get_db)):
    results = []
    for file in files:
        data = await file.read()
        if len(data) > MAX_UPLOAD_MB * 1024 * 1024:
            raise HTTPException(413, f"{file.filename} exceeds the {MAX_UPLOAD_MB} MB limit.")
        name = file.filename or "resume"
        if name.lower().endswith(".pdf"):
            try:
                text = extract_text_from_pdf(data)
            except Exception as exc:
                raise HTTPException(400, str(exc))
        elif name.lower().endswith((".txt", ".text")):
            text = data.decode("utf-8", errors="replace").strip()
            if not text:
                raise HTTPException(400, f"{name} is empty.")
        else:
            raise HTTPException(415, f"Unsupported file type: {name}")

        extracted = extract_resume(text)
        candidate = Candidate(
            name=extracted.get("name") or "Unknown Candidate",
            email=extracted.get("email"),
            phone=extracted.get("phone"),
            location=extracted.get("location"),
            resume_filename=name,
            resume_text=text,
            extracted_json=json.dumps(extracted),
        )
        db.add(candidate)
        db.commit()
        db.refresh(candidate)
        results.append(candidate)

    return [
        CandidateOut(
            id=c.id, name=c.name, email=c.email, phone=c.phone,
            location=c.location, resume_filename=c.resume_filename,
            extracted=json.loads(c.extracted_json)
        ) for c in results
    ]

@router.get("", response_model=list[CandidateOut])
def list_candidates(db: Session = Depends(get_db)):
    candidates = db.query(Candidate).order_by(Candidate.id.desc()).all()
    return [
        CandidateOut(
            id=c.id, name=c.name, email=c.email, phone=c.phone,
            location=c.location, resume_filename=c.resume_filename,
            extracted=json.loads(c.extracted_json)
        ) for c in candidates
    ]

@router.get("/{candidate_id}", response_model=CandidateOut)
def get_candidate(candidate_id: int, db: Session = Depends(get_db)):
    c = db.get(Candidate, candidate_id)
    if not c:
        raise HTTPException(404, "Candidate not found")
    return CandidateOut(
        id=c.id, name=c.name, email=c.email, phone=c.phone,
        location=c.location, resume_filename=c.resume_filename,
        extracted=json.loads(c.extracted_json)
    )
