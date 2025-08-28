from fastapi import HTTPException
from sqlmodel import Session, select
from . import db
from . import env
from .models.user import FSUserModel, RegisterUserRequest, UserLogin
from . import passwords
from .tokens import create_token


def get_user_by_id(userid) -> FSUserModel:
    engine = db.open_engine(env.get_env('SQL_URL'))
    with Session(engine) as session:
        statement = select(FSUserModel).where(FSUserModel.id == userid)
        user = session.exec(statement).first()
        if user is None:
            raise HTTPException(status_code=404, detail='User not found')
        return user

def get_user(username) -> FSUserModel:
    engine = db.open_engine(env.get_env('SQL_URL'))
    with Session(engine) as session:
        statement = select(FSUserModel).where(FSUserModel.username == username)
        user = session.exec(statement).first()
        if user is None:
            raise HTTPException(status_code=404, detail='User not found')
        return user

def register_user(request: RegisterUserRequest) -> UserLogin:
    engine = db.open_engine(env.get_env('SQL_URL'))
    with Session(engine) as session:
        (pwd, salt) = passwords.hash_password(request.password)
        db_model = FSUserModel(username = request.username, password=pwd, salt=salt)
        session.add(db_model)
        session.commit()
        (token, expires) = create_token({ 'sub': str(db_model.id) })
        return UserLogin(access_token=token, expires=expires, token_type='bearer')    

def login(username: str, password: str) -> UserLogin:
    user = get_user(username)    
    if not passwords.verify_password(password, user.salt, user.password):
        raise HTTPException(status_code=401, detail = 'Invalid credentials')    
    (token, expires) = create_token({ 'sub': str(user.id) })
    return UserLogin(access_token=token, expires=expires, token_type='bearer')