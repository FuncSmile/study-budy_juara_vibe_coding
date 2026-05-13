import json
import re
from functools import lru_cache
from typing import Union

import google.generativeai as genai

from app.core.config import get_settings


@lru_cache
def _get_model() -> genai.GenerativeModel:
    settings = get_settings()
    genai.configure(api_key=settings.GEMINI_API_KEY)
    # Gunakan nama model dari settings atau default ke gemini-1.5-flash
    model_name = settings.GEMINI_MODEL if hasattr(settings, 'GEMINI_MODEL') else 'gemini-1.5-flash'
    return genai.GenerativeModel(model_name)


def _extract_json(raw: str) -> Union[dict, list]:
    """Membersihkan markdown dan konversi ke dict/list."""
    try:
        cleaned = re.sub(r"^```(?:json)?\s*|\s*```$", "", raw.strip(), flags=re.MULTILINE)
        return json.loads(cleaned)
    except json.JSONDecodeError as e:
        raise ValueError(f"Response bukan valid JSON: {e}\nRaw: {raw}")


async def call_gemini(
    prompt: str,
    is_json: bool = True,
    temperature: float = 0.7,
) -> Union[dict, list, str]:
    """
    Call Gemini API dengan dukungan JSON dan text responses.
    
    Args:
        prompt: Prompt untuk Gemini
        is_json: Jika True, harapkan response JSON dan ekstrak
        temperature: Kontrol kreativitas (0.0-2.0)
    
    Returns:
        Dict/List jika is_json=True, str jika is_json=False
    """
    try:
        model = _get_model()
        
        # Buat generation config
        generation_config = {
            "temperature": temperature,
            "max_output_tokens": 8192,
        }
        
        # Jika butuh JSON, set response_mime_type
        if is_json:
            generation_config["response_mime_type"] = "application/json"
        
        response = model.generate_content(
            prompt,
            generation_config=genai.types.GenerationConfig(**generation_config),
        )

        if not response.text:
            raise ValueError("Response kosong dari Gemini API")

        # Detect truncation (finish_reason MAX_TOKENS = 2)
        try:
            finish_reason = response.candidates[0].finish_reason
            if finish_reason == 2:
                raise ValueError("Response Gemini terputus (max tokens dicapai). Cuba teks yang lebih pendek.")
        except (AttributeError, IndexError):
            pass
        
        # Jika JSON, parse; kalau text, kembalikan langsung
        if is_json:
            return _extract_json(response.text)
        else:
            return response.text
            
    except json.JSONDecodeError as e:
        raise ValueError(f"Gemini response bukan valid JSON: {e}")
    except Exception as e:
        raise ValueError(f"Error calling Gemini: {str(e)}")
