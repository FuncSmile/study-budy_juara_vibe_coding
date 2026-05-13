from fastapi import APIRouter, HTTPException

from app.schemas.text import TextRequest
from app.schemas.eli5 import Eli5Response
from app.services.gemini_client import call_gemini
from app.services.prompt_templates import build_eli5_prompt

router = APIRouter()


@router.post("/eli5", response_model=Eli5Response)
async def generate_eli5(body: TextRequest):
    prompt = build_eli5_prompt(body.text)
    try:
        result = await call_gemini(prompt)
        return Eli5Response(**result)
    except (KeyError, TypeError, ValueError) as e:
        raise HTTPException(status_code=502, detail=f"Respons AI tidak valid: {e}")
