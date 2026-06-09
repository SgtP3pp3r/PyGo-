from fastapi import APIRouter, Depends, HTTPException, Header
from jose import JWTError
from schemes.users import UserCreate, UserLogin, UserProgressUpdate
from services.auth import AuthService
from core.security import decode_token

router = APIRouter()

service = AuthService()


def get_current_user_id(authorization: str = Header(default=None)) -> int:
    if not authorization or not authorization.startswith("Bearer "):
        raise HTTPException(status_code=401, detail="No autorizado")
    token = authorization.removeprefix("Bearer ").strip()
    try:
        return decode_token(token)
    except (JWTError, ValueError, KeyError):
        raise HTTPException(status_code=401, detail="Token inválido")


@router.post("/register")
async def register(user: UserCreate):
    try:
        return service.register(user)
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))


@router.post("/login")
async def login(user: UserLogin):
    try:
        return service.login(user.tag, user.password)
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))


@router.patch("/progress")
async def update_progress(
    progress: UserProgressUpdate,
    user_id: int = Depends(get_current_user_id),
):
    try:
        return service.update_progress(
            user_id, progress.experience, progress.levels_completed
        )
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))
