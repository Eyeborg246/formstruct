from contextlib import asynccontextmanager
from typing import Annotated
from fastapi import Depends, FastAPI
from fastapi.security import OAuth2PasswordBearer, OAuth2PasswordRequestForm
from fastapi.middleware.cors import CORSMiddleware
from . import db
from .models.user import UserLogin, FSUserModel
from .models.form import FSFormViewModel
from .routers import form_router, user_router
from .env import get_env



@asynccontextmanager
async def lifespan(app: FastAPI):
    db.setup(get_env('SQL_URL'))
    yield

app = FastAPI(lifespan=lifespan)
app.include_router(user_router.router)
app.include_router(form_router.router)

origins = [
    'http://localhost:4200'
]

app.add_middleware(CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=['*'],
    allow_headers=['*'])

@app.get('/')
async def root():
    return { 'status': 'ok' }





    