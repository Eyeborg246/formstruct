from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from . import db
from .routers import form_router, user_router, template_router
from .env import get_env



@asynccontextmanager
async def lifespan(app: FastAPI):
    db.setup(get_env('SQL_URL'))
    yield

app = FastAPI(lifespan=lifespan)
app.include_router(user_router.router)
app.include_router(form_router.router)
app.include_router(template_router.router)

origins = [
    get_env('CORS_ALLOW_ORIGIN')
]

app.add_middleware(CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=['*'],
    allow_headers=['*'])

@app.get('/')
async def root():
    return { 'status': 'ok' }





    