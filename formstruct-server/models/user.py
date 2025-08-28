from datetime import datetime
from pydantic import BaseModel
from sqlmodel import SQLModel, Field

class FSUserModel(SQLModel, table=True):
    id: int | None = Field(default=None, primary_key=True)
    username: str = Field(index=True, unique=True)
    password: str
    salt: str

class RegisterUserRequest(BaseModel):
    username: str = Field(None, title = 'Username')
    password: str = Field(None, title = 'Password')

class UserLogin(BaseModel):
    access_token: str
    token_type: str
    expires: datetime
