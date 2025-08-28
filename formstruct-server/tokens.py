from fastapi import HTTPException
import jwt
from datetime import datetime, timezone, timedelta
from . import env
import os


def load_key():
    path = os.path.join(env.get_env('DATA_PATH'), 'config', 'secret.key')
    with open(path, 'r') as s_input:
        secret = s_input.read(64)
        return secret
    
secret = load_key()
alg = 'HS256'
expires_min = 30

    

def create_token(data: dict):    
    encode = data.copy()
    expires = datetime.now(timezone.utc) + timedelta(minutes=expires_min)
    encode.update({ 'exp': expires })
    encoded_jwt = jwt.encode(encode, secret, algorithm=alg)
    return (encoded_jwt, expires)


def read_token(token: str):
    try:
        payload = jwt.decode(token, secret, algorithms=[alg])
        userid = payload.get('sub')
        return userid
    except jwt.InvalidTokenError:
        raise HTTPException(status_code=401, headers={'WWW-Authenticate': 'Bearer'})


