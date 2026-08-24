# Architecture

The system is split into a React frontend and FastAPI backend.

Frontend:
- React + TypeScript
- Vite
- Tailwind CSS
- REST API client

Backend:
- FastAPI
- SQLAlchemy
- SQLite
- PyMuPDF
- OpenAI client

Pipeline:

Resume upload
→ file validation
→ PDF/TXT extraction
→ structured resume extraction
→ database persistence
→ job/candidate matching
→ component scoring
→ Python weighted score
→ ranking
→ dashboard
