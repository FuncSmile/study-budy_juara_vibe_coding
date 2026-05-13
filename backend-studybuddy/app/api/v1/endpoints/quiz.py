from fastapi import APIRouter, HTTPException

from app.schemas.text import TextRequest
from app.schemas.quiz import QuizResponse
from app.services.gemini_client import call_gemini
from app.services.prompt_templates import build_quiz_prompt

router = APIRouter()


@router.post("/quiz", response_model=QuizResponse)
async def generate_quiz(body: TextRequest):
    prompt = build_quiz_prompt(body.text)
    try:
        result = await call_gemini(prompt)
        return QuizResponse(**result)
    except (KeyError, TypeError, ValueError) as e:
        raise HTTPException(status_code=502, detail=f"Respons AI tidak valid: {e}")
