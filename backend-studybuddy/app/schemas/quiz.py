from pydantic import BaseModel


class QuizItem(BaseModel):
    question: str
    options: list[str]
    correct_answer: str


class QuizResponse(BaseModel):
    quiz: list[QuizItem]
