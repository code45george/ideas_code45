from pydantic import BaseModel


class Idea(BaseModel):
    id: str
    title: str
    score: int


class IdeaCreate(BaseModel):
    title: str
