import json
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.models.job import Job
from app.models.candidate import Candidate
from app.models.screening import ScreeningResult
from app.schemas.screening import AnalyzeRequest, ScreeningOut
from app.services.resume_matcher import match_candidate

router = APIRouter(prefix="/api/screenings", tags=["screenings"])

def serialize(r):
    return ScreeningOut(
        id=r.id, candidate_id=r.candidate_id, job_id=r.job_id,
        overall_score=r.overall_score, classification=r.classification,
        skills_score=r.skills_score, experience_score=r.experience_score,
        responsibility_score=r.responsibility_score, education_score=r.education_score,
        projects_score=r.projects_score, matching_skills=json.loads(r.matching_skills),
        missing_skills=json.loads(r.missing_skills), justification=r.justification,
        recommendation=r.recommendation, candidate_name=r.candidate.name
    )

@router.post("/analyze", response_model=list[ScreeningOut])
def analyze(payload: AnalyzeRequest, db: Session = Depends(get_db)):
    job = db.get(Job, payload.job_id)
    if not job:
        raise HTTPException(404, "Job not found")
    output = []
    for candidate_id in payload.candidate_ids:
        candidate = db.get(Candidate, candidate_id)
        if not candidate:
            raise HTTPException(404, f"Candidate {candidate_id} not found")
        extracted = json.loads(candidate.extracted_json)
        result = match_candidate(extracted, candidate.resume_text, job.description)
        row = ScreeningResult(
            candidate_id=candidate.id,
            job_id=job.id,
            overall_score=result["overall_score"],
            classification=result["classification"],
            skills_score=result["skills_score"],
            experience_score=result["experience_score"],
            responsibility_score=result["responsibility_score"],
            education_score=result["education_score"],
            projects_score=result["projects_score"],
            matching_skills=json.dumps(result.get("matching_skills", [])),
            missing_skills=json.dumps(result.get("missing_skills", [])),
            justification=result.get("justification", ""),
            recommendation=result.get("recommendation", ""),
        )
        db.add(row)
        db.commit()
        db.refresh(row)
        output.append(serialize(row))
    return sorted(output, key=lambda x: x.overall_score, reverse=True)

@router.get("/{job_id}", response_model=list[ScreeningOut])
def results(job_id: int, db: Session = Depends(get_db)):
    rows = db.query(ScreeningResult).filter(ScreeningResult.job_id == job_id).all()
    return sorted([serialize(r) for r in rows], key=lambda x: x.overall_score, reverse=True)

@router.get("/{job_id}/ranking", response_model=list[ScreeningOut])
def ranking(job_id: int, db: Session = Depends(get_db)):
    rows = db.query(ScreeningResult).filter(ScreeningResult.job_id == job_id).all()
    return sorted([serialize(r) for r in rows], key=lambda x: x.overall_score, reverse=True)
