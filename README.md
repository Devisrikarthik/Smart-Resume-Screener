# Smart Resume Screener

A modern resume screening dashboard that extracts structured candidate information from resumes and compares candidates with a job description using an explainable weighted scoring model.

## Features

- PDF and TXT resume uploads
- Structured extraction of skills, education, experience, certifications and projects
- LLM-assisted semantic matching
- Deterministic weighted score calculation
- Strong / Moderate / Weak match classification
- Candidate ranking, search and filters
- Candidate detail view
- SQLite persistence
- Demo mode that works without an API key
- FastAPI Swagger documentation
- Backend tests
- Docker configuration

## Architecture

React + Vite frontend
→ FastAPI REST API
→ Resume parser
→ LLM extraction/matching
→ SQLite database
→ deterministic scoring engine
→ results dashboard

## Requirements

- Python 3.11+
- Node.js 20+
- npm
- Optional OpenAI API key for real LLM mode

## Quick start

### Backend

Windows:

```powershell
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
copy .env.example .env
uvicorn app.main:app --reload
```

Linux/macOS:

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
cp ../.env.example .env
uvicorn app.main:app --reload
```

Backend: http://localhost:8000  
Swagger: http://localhost:8000/docs

### Frontend

In another terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend: http://localhost:5173

## Environment

Set `DEMO_MODE=true` to use deterministic local demo data and no API key.

For real LLM mode:

```env
DEMO_MODE=false
OPENAI_API_KEY=your_key
OPENAI_MODEL=gpt-4o-mini
```

## Scoring

Final score:

- Skills: 40%
- Experience: 25%
- Responsibilities: 20%
- Education/Certifications: 10%
- Projects/Other evidence: 5%

Classification:

- 80–100 Strong Match
- 60–79 Moderate Match
- 0–59 Weak Match

The LLM supplies component scores; Python calculates the final weighted score.

## API

- `GET /api/health`
- `POST /api/jobs`
- `GET /api/jobs`
- `GET /api/jobs/{id}`
- `POST /api/candidates/upload`
- `GET /api/candidates`
- `GET /api/candidates/{id}`
- `POST /api/screenings/analyze`
- `GET /api/screenings/{job_id}`
- `GET /api/screenings/{job_id}/ranking`

## Tests

```bash
cd backend
pytest
```

## Docker

```bash
docker compose up --build
```

## Fairness and privacy

The matching prompts instruct the model to ignore protected or sensitive characteristics and use only job-relevant evidence. Do not use the tool to make decisions based on protected characteristics. Uploaded resumes are stored locally in SQLite in this development project.

## Demo workflow

Create a job, upload the three sample resumes, click Analyze Candidates, then inspect the ranked results and candidate detail pages.

## LLM prompts

The extraction and matching prompts are kept in `backend/app/prompts/` so they can be reviewed and improved independently of API routes.
