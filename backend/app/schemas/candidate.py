from typing import Any
from pydantic import BaseModel

class CandidateOut(BaseModel):
    id: int
    name: str
    email: str | None
    phone: str | None
    location: str | None
    resume_filename: str
    extracted: dict[str, Any]
