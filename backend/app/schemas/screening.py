from pydantic import BaseModel, Field

class AnalyzeRequest(BaseModel):
    job_id: int
    candidate_ids: list[int] = Field(min_length=1)

class ScreeningOut(BaseModel):
    id: int
    candidate_id: int
    job_id: int
    overall_score: float
    classification: str
    skills_score: float
    experience_score: float
    responsibility_score: float
    education_score: float
    projects_score: float
    matching_skills: list[str]
    missing_skills: list[str]
    justification: str
    recommendation: str
    candidate_name: str
