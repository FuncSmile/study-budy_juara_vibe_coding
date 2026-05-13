from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.core.config import get_settings
from app.api.v1.router import router as api_router
from app.utils.exceptions import value_error_handler, generic_error_handler

settings = get_settings()

app = FastAPI(
    title="Personal Study Buddy API",
    description="Backend AI untuk #JuaraVibeCoding — Summary, ELI5, Quiz via Gemini 1.5 Flash.",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins_list,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.add_exception_handler(ValueError, value_error_handler)
app.add_exception_handler(Exception, generic_error_handler)

app.include_router(api_router)


@app.get("/")
def root():     
    return {"service": "studybuddy-api", "status": "ok"}


@app.get("/health")
def health():
    return {"status": "healthy"}
