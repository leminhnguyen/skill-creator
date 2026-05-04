from fastapi import APIRouter
from fastapi.responses import JSONResponse

from services import skill_service

router = APIRouter()


@router.get("/skills")
def list_skills():
    return skill_service.list_skills()


@router.get("/skills/{name}")
def get_skill(name: str):
    skill = skill_service.get_skill(name)
    if not skill:
        return JSONResponse(status_code=404, content={"detail": "Skill not found"})
    return skill


@router.delete("/skills/{name}")
def delete_skill(name: str):
    deleted = skill_service.delete_skill(name)
    if not deleted:
        return JSONResponse(status_code=404, content={"detail": "Skill not found"})
    return {"ok": True}
