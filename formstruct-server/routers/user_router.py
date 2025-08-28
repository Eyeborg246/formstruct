from typing import Annotated
from fastapi import APIRouter, Depends
from fastapi.security import OAuth2PasswordRequestForm
from ..dependencies import get_current_user
from ..models.user import FSUserModel, UserLogin
from .. import users

router = APIRouter()

@router.post('/login')
async def login(form_data: Annotated[OAuth2PasswordRequestForm, Depends()]) -> UserLogin:
    return users.login(form_data.username, form_data.password)

@router.post('/users')
async def register(request: users.RegisterUserRequest) -> UserLogin:
    return users.register_user(request)

@router.get('/user')
async def get_user(user: Annotated[FSUserModel, Depends(get_current_user)]):
    return {
        'userid': user.id,
        'username': user.username
    }