import json
from app.core.config import DEMO_MODE, OPENAI_API_KEY, OPENAI_MODEL
from app.services.scoring import calculate_score, classification
from app.prompts.resume_matching import MATCHING_PROMPT

def demo_match(candidate: dict, job_description: str) -> dict:
    skills = {str(s).lower() for s in candidate.get("technical_skills", [])}
    job = job_description.lower()
    matching = [s for s in candidate.get("technical_skills", []) if s.lower() in job]
    if not matching:
        matching = list(candidate.get("technical_skills", []))[:2]
    base = min(95, max(35, 50 + len(matching) * 10))
    parts = {
        "skills_score": base,
        "experience_score": max(35, base - 5),
        "responsibility_score": max(35, base - 3),
        "education_score": max(40, base - 8),
        "projects_score": max(40, base - 2),
    }
    return {
        **parts,
        "matching_skills": matching,
        "missing_skills": ["Docker"] if "docker" in job and "docker" not in skills else [],
        "justification": f"The candidate demonstrates relevant evidence across {len(matching)} matching skill areas.",
        "recommendation": "Recommended for interview" if base >= 80 else "Consider for further screening" if base >= 60 else "Do not prioritize for interview"
    }

def match_candidate(candidate: dict, resume_text: str, job_description: str) -> dict:
    if DEMO_MODE or not OPENAI_API_KEY:
        result = demo_match(candidate, job_description)
    else:
        from openai import OpenAI
        client = OpenAI(api_key=OPENAI_API_KEY)
        response = client.chat.completions.create(
            model=OPENAI_MODEL,
            temperature=0,
            response_format={"type": "json_object"},
            messages=[
                {"role": "system", "content": MATCHING_PROMPT},
                {"role": "user", "content": json.dumps({
                    "job_description": job_description,
                    "candidate": candidate,
                    "resume_text": resume_text[:30000]
                })}
            ],
        )
        result = json.loads(response.choices[0].message.content)

    result["overall_score"] = calculate_score(result)
    result["classification"] = classification(result["overall_score"])
    return result
