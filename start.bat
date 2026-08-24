@echo off
start "Smart Resume Screener Backend" cmd /k "cd backend && if not exist .venv python -m venv .venv && call .venv\Scripts\activate && pip install -r requirements.txt && if not exist .env copy ..\.env.example .env && uvicorn app.main:app --reload"
start "Smart Resume Screener Frontend" cmd /k "cd frontend && npm install && npm run dev"
