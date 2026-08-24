import fitz
from app.services.pdf_parser import extract_text_from_pdf

def test_pdf_extraction():
    doc = fitz.open()
    page = doc.new_page()
    page.insert_text((72, 72), "Python SQL Machine Learning")
    data = doc.tobytes()
    doc.close()
    assert "Python" in extract_text_from_pdf(data)
