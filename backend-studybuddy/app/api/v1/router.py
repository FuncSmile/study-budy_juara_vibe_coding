from fastapi import APIRouter

from app.api.v1.endpoints import extract, summary, eli5, quiz

router = APIRouter(prefix="/api")

router.include_router(extract.router, tags=["Extract"])
router.include_router(summary.router, tags=["Summary"])
router.include_router(eli5.router, tags=["ELI5"])
router.include_router(quiz.router, tags=["Quiz"])
