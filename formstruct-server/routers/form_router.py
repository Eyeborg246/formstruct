from typing import Annotated
from fastapi import APIRouter, Depends
from ..dependencies import get_current_user
from .. import forms
from ..models.form import FSFormViewModel
from ..models.user import FSUserModel

router = APIRouter()

@router.get('/forms')
async def get_user_forms(user: Annotated[FSUserModel, Depends(get_current_user)]) -> list[FSFormViewModel]:
    return forms.get_all_forms(user.id)

@router.get('/forms/{id}')
async def get_user_form(id: int, user: Annotated[FSUserModel, Depends(get_current_user)]) -> FSFormViewModel:
    return forms.get_form(user.id, id)

@router.post('/forms')
async def create_form(form: forms.CreateFormRequestModel, user: Annotated[FSUserModel, Depends(get_current_user)]) -> FSFormViewModel:
    return forms.create_form(user.id, form)

@router.put('/forms')
async def update_form(form: forms.UpdateFormRequestModel, user: Annotated[FSUserModel, Depends(get_current_user)]) -> FSFormViewModel:
    return forms.update_form(user.id, form)