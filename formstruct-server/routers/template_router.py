from typing import Annotated
from fastapi import APIRouter, Depends

from ..models.form import FSFormViewModel

from ..models.template import TemplateLinkView

from ..dependencies import get_current_user

from ..models.user import FSUserModel
from .. import templates

router = APIRouter()

@router.get('/templatelink/{id}', response_model=TemplateLinkView)
async def get_template_link(id: int, user: Annotated[FSUserModel, Depends(get_current_user)]):
    return templates.create_new_template_link(id, user.id)

@router.get('/template/{token}', response_model=FSFormViewModel)
async def get_template(token: str):
    return templates.get_form_from_template_link(token)

