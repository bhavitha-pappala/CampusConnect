
from fastapi import FastAPI, UploadFile, File, HTTPException
from pydantic import BaseModel, Field
from typing import List

from recommendation import recommend_opportunities
from resume_analyzer import analyze_resume

app = FastAPI(
    title="CampusConnect AI Service",
    description="AI-powered campus opportunity recommendations",
    version="1.0.0"
)


class RecommendationRequest(BaseModel):
    studentSkills: List[str]
    opportunities: List[dict]


class SkillGapRequest(BaseModel):
    studentSkills: List[str]
    requiredSkills: List[str]


class EligibilityRequest(BaseModel):
    studentYear: int
    studentBranch: str
    requiredYear: int = 0
    eligibleBranches: List[str] = Field(default_factory=list)


@app.get("/")
def home():
    return {
        "success": True,
        "message": "Welcome to CampusConnect AI Service!"
    }


@app.get("/health")
def health():
    return {
        "success": True,
        "message": "AI Service is running successfully!"
    }


@app.post("/recommend")
def get_recommendations(data: RecommendationRequest):
    recommendations = recommend_opportunities(
        data.studentSkills,
        data.opportunities
    )
    return {
        "success": True,
        "recommendations": recommendations
    }


@app.post("/skill-gap")
def analyze_skill_gap(data: SkillGapRequest):
    student = {s.strip().lower() for s in data.studentSkills}

    matched = []
    missing = []

    for skill in data.requiredSkills:
        if skill.strip().lower() in student:
            matched.append(skill)
        else:
            missing.append(skill)

    percentage = (
        round(len(matched) / len(data.requiredSkills) * 100, 2)
        if data.requiredSkills else 100
    )

    suggestions = [
        f"Learn and practice {skill}"
        for skill in missing
    ]

    return {
        "success": True,
        "matchedSkills": matched,
        "missingSkills": missing,
        "matchPercentage": percentage,
        "suggestions": suggestions
    }


@app.post("/check-eligibility")
def check_eligibility(data: EligibilityRequest):
    reasons = []

    year_ok = (
        data.requiredYear == 0
        or data.studentYear >= data.requiredYear
    )

    branches = [
        b.strip().lower()
        for b in data.eligibleBranches
    ]

    branch_ok = (
        not branches
        or data.studentBranch.strip().lower() in branches
    )

    if not year_ok:
        reasons.append(
            "Your current academic year does not meet the requirement."
        )

    if not branch_ok:
        reasons.append(
            "Your branch is not included in the eligible branches."
        )

    return {
        "success": True,
        "eligible": year_ok and branch_ok,
        "reasons": reasons if reasons else [
            "You meet the specified criteria."
        ]
    }


@app.post("/analyze-resume")
async def analyze_uploaded_resume(file: UploadFile = File(...)):

    if file.content_type != "application/pdf":
        raise HTTPException(
            status_code=400,
            detail="Please upload a PDF file."
        )

    file_bytes = await file.read()

    if len(file_bytes) > 5 * 1024 * 1024:
        raise HTTPException(
            status_code=413,
            detail="PDF size must be 5 MB or less."
        )

    result = analyze_resume(file_bytes)

    if not result["success"]:
        raise HTTPException(
            status_code=400,
            detail=result["message"]
        )

    return result
