import secrets
import hashlib
import base64

def hash_password(pt_password: str, salt = None):
    if salt is None:
        salt = secrets.token_bytes(16)
    pt_bytes = pt_password.encode('utf-8')
    c_bytes = hashlib.sha512(pt_bytes + salt).digest()
    c_text = base64.b64encode(c_bytes).decode('utf-8')
    salt_text = base64.b64encode(salt).decode('utf-8')
    return (c_text, salt_text)

def verify_password(pt_password: str, salt_text: str, hash_pwd: str):
    salt_bytes = base64.b64decode(salt_text)
    (test, _) = hash_password(pt_password, salt_bytes)
    return test == hash_pwd


