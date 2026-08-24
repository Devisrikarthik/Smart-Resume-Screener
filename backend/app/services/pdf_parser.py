import fitz

def extract_text_from_pdf(data: bytes) -> str:
    document = fitz.open(stream=data, filetype="pdf")
    try:
        text = "\n".join(page.get_text("text") for page in document)
    finally:
        document.close()
    text = " ".join(text.split())
    if not text:
        raise ValueError("Unable to extract readable text from the uploaded PDF.")
    return text
