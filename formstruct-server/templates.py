
from fastapi import HTTPException
from sqlmodel import Session, select

from .models.form import FSFormModel
from .models.template import TemplateLink
from . import db
from . import env
import secrets
from datetime import datetime, timedelta, timezone


def _random_token():
    return secrets.token_urlsafe(16)

def create_new_template_link(form_id: int, user_id: int):
    engine = db.open_engine(env.get_env('SQL_URL'))
    with Session(engine) as session:
        stmt = select(FSFormModel).where(FSFormModel.id == form_id, FSFormModel.user_id == user_id)
        form = session.exec(stmt).first()
        if form is None:
            raise HTTPException(status_code=404, detail="Form not found")
        link = TemplateLink(link=_random_token(), form=form, expires=datetime.now(timezone.utc) + timedelta(days=30))
        session.add(link)
        session.commit()
        session.refresh(link)        
        return link      