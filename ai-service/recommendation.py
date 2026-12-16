
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity


def recommend_opportunities(student_skills, opportunities):

    if not student_skills or not opportunities:
        return []

    student_text = " ".join(student_skills)

    opportunity_texts = [
        " ".join(item.get("skillsRequired", []))
        for item in opportunities
    ]

    all_texts = [student_text] + opportunity_texts

    vectorizer = TfidfVectorizer()
    tfidf_matrix = vectorizer.fit_transform(all_texts)

    similarity_scores = cosine_similarity(
        tfidf_matrix[0:1],
        tfidf_matrix[1:]
    )[0]

    recommendations = []

    for opportunity, score in zip(opportunities, similarity_scores):
        recommendations.append({
            **opportunity,
            "matchScore": round(float(score * 100), 2)
        })

    recommendations.sort(
        key=lambda item: item["matchScore"],
        reverse=True
    )

    return recommendations
