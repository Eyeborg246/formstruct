from typing import Annotated
from fastapi import Depends
from fastapi.security import OAuth2PasswordBearer
from . import tokens
from . import users


oauth2_scheme = OAuth2PasswordBearer(tokenUrl='login')

async def get_current_user(token: Annotated[str, Depends(oauth2_scheme)]):
     id = tokens.read_token(token)
     return users.get_user_by_id(int(id))