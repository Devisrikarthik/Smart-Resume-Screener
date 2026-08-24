WEIGHTS = {
    "skills_score": 0.40,
    "experience_score": 0.25,
    "responsibility_score": 0.20,
    "education_score": 0.10,
    "projects_score": 0.05,
}

def calculate_score(parts: dict) -> int:
    score = sum(float(parts.get(k, 0)) * w for k, w in WEIGHTS.items())
    return max(0, min(100, round(score)))

def classification(score: int) -> str:
    if score >= 80:
        return "Strong Match"
    if score >= 60:
        return "Moderate Match"
    return "Weak Match"
