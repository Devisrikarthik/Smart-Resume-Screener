from app.services.scoring import calculate_score, classification

def test_score():
    parts = {
        "skills_score": 100,
        "experience_score": 80,
        "responsibility_score": 90,
        "education_score": 70,
        "projects_score": 60,
    }
    assert calculate_score(parts) == 88
    assert classification(89) == "Strong Match"
    assert classification(70) == "Moderate Match"
    assert classification(40) == "Weak Match"
