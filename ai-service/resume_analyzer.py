
import re
from pypdf import PdfReader
from io import BytesIO

TECHNICAL_SKILLS = [
    "Python",
    "Java",
    "C++",
    "C",
    "JavaScript",
    "HTML",
    "CSS",
    "React",
    "Node.js",
    "Express",
    "MongoDB",
    "SQL",
    "MySQL",
    "Machine Learning",
    "Deep Learning",
    "Artificial Intelligence",
    "Data Science",
    "Pandas",
    "NumPy",
    "Scikit-learn",
    "Flutter",
    "Bootstrap",
    "Git",
    "GitHub",
    "FastAPI",
    "Django"
]

def analyze_resume(file_bytes):
    try:
        reader = PdfReader(BytesIO(file_bytes))

        if reader.is_encrypted:
            return {
                "success": False,
                "message": "Password-protected PDFs are not supported."
            }

        text = ""

        for page in reader.pages:
            text += page.extract_text() or ""

        if not text.strip():
            return {
                "success": False,
                "message": "No readable text found in the PDF."
            }

        detected_skills = []

        for skill in TECHNICAL_SKILLS:
            pattern = r"(?<!\w)" + re.escape(skill) + r"(?!\w)"

            if re.search(pattern, text, re.IGNORECASE):
                detected_skills.append(skill)

        suggestions = []

        if not detected_skills:
            suggestions.append(
                "Add relevant technical skills to your resume."
            )

        if len(text.split()) < 100:
            suggestions.append(
                "Consider adding more details about your projects and experience."
            )

        if not suggestions:
            suggestions.append(
                "Include measurable achievements and relevant project details."
            )

        return {
            "success": True,
            "extractedTextLength": len(text),
            "detectedSkills": detected_skills,
            "totalSkills": len(detected_skills),
            "suggestions": suggestions
        }

    except Exception as error:
        return {
            "success": False,
            "message": "Unable to analyze this PDF."
        }
