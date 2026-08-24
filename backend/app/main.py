from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.core.database import Base, engine
from app.models import Job, Candidate, ScreeningResult
from app.api.jobs import router as jobs_router
from app.api.candidates import router as candidates_router
from app.api.screenings import router as screenings_router

Base.metadata.create_all(bind=engine)

app = FastAPI(title="Smart Resume Screener API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(jobs_router)
app.include_router(candidates_router)
app.include_router(screenings_router)

@app.get("/api/health")
def health():
    return {"status": "ok"}
