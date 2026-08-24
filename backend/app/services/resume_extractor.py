import json
from typing import Any
from app.core.config import DEMO_MODE, OPENAI_API_KEY, OPENAI_MODEL
from app.prompts.resume_extraction import EXTRACTION_PROMPT

def demo_extract(text: str) -> dict[str, Any]:
    lower = text.lower()
    skills = []
    for skill in ["Python", "SQL", "Machine Learning", "FastAPI", "React", "Docker", "Java", "AWS"]:
        if skill.lower() in lower:
            skills.append(skill)
    return {
        "name": "Demo Candidate",
        "email": None,
        "phone": None,
        "location": None,
        "technical_skills": skills,
        "soft_skills": ["Communication"] if "communication" in lower else [],
        "education": [],
        "experience": [],
        "certifications": [],
        "projects": []
    }

def extract_resume(text: str) -> dict[str, Any]:
    if DEMO_MODE or not OPENAI_API_KEY:
        return demo_extract(text)

    from openai import OpenAI
    client = OpenAI(api_key=OPENAI_API_KEY)
    response = client.chat.completions.create(
        model=OPENAI_MODEL,
        temperature=0,
        response_format={"type": "json_object"},
        messages=[
            {"role": "system", "content": EXTRACTION_PROMPT},
            {"role": "user", "content": text[:30000]}
        ],
    )
    return json.loads(response.choices[0].message.content)
