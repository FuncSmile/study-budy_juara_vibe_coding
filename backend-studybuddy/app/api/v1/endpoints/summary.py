from fastapi import APIRouter, HTTPException

from app.schemas.text import TextRequest
from app.schemas.summary import SummaryResponse
from app.services.gemini_client import call_gemini
from app.services.prompt_templates import build_summary_prompt

router = APIRouter()


@router.post("/summary", response_model=SummaryResponse)
async def generate_summary(body: TextRequest):
    prompt = build_summary_prompt(body.text)
    try:
        result = await call_gemini(prompt)
        return SummaryResponse(**result)
    except (KeyError, TypeError, ValueError) as e:
        raise HTTPException(status_code=502, detail=f"Respons AI tidak valid: {e}")
