from fastapi import APIRouter, HTTPException
from ..models import Idea, IdeaCreate

router = APIRouter()

_DB: list[Idea] = [
    Idea(id="1", title="Launch AI Feature", score=82),
    Idea(id="2", title="Refactor Onboarding", score=67),
]


@router.get("/", response_model=list[Idea])
def list_ideas() -> list[Idea]:
    return _DB


@router.post("/", response_model=Idea, status_code=201)
def create_idea(payload: IdeaCreate) -> Idea:
    new_id = str(len(_DB) + 1)
    idea = Idea(id=new_id, title=payload.title, score=0)
    _DB.append(idea)
    return idea


@router.get("/{idea_id}", response_model=Idea)
def get_idea(idea_id: str) -> Idea:
    for i in _DB:
        if i.id == idea_id:
            return i
    raise HTTPException(status_code=404, detail="Idea not found")
