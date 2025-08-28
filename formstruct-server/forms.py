from fastapi import HTTPException
from sqlmodel import Session, select
from .env import get_env
from .models.form import CreateFormRequestModel, FSFieldModel, FSFormModel, FSFormViewModel, FSPageModel, UpdateFieldRequestModel, UpdateFormRequestModel, UpdatePageRequestModel
from . import db

def get_form(userid, formid):
    with Session(db.open_engine(get_env('SQL_URL'))) as session:
        statement = select(FSFormModel).join(FSPageModel, isouter=True).join(FSFieldModel, isouter=True).where(FSFormModel.user_id == userid, FSFormModel.id == formid)
        result = session.exec(statement).first()
        if result is None:
            raise HTTPException(status_code=404, detail='Form not found')
        return FSFormViewModel.model_validate(result)

def get_all_forms(userid):
    with Session(db.open_engine(get_env('SQL_URL'))) as session:
        statement = select(FSFormModel).where(FSFormModel.user_id == userid)
        results = session.exec(statement).all()
        return [FSFormViewModel.model_validate(f) for f in results]    

def create_form(userid, form: CreateFormRequestModel):  
    db_form = FSFormModel(user_id=userid, title=form.title, pages=form.pages)
    with Session(db.open_engine(get_env('SQL_URL'))) as session:        
        session.add(db_form)
        session.commit()
        return FSFormViewModel.model_validate(db_form)
    
def update_form(userid, form: UpdateFormRequestModel):
    with Session(db.open_engine(get_env('SQL_URL'))) as session:
        statement = select(FSFormModel).join(FSPageModel, isouter=True).join(FSFieldModel, isouter=True).where(FSFormModel.user_id == userid, FSFormModel.id == form.id)
        result = session.exec(statement).first()
        if result is None:
            raise HTTPException(status_code=404, detail='Form not found')
        
        updated = result.sqlmodel_update(form.model_dump(exclude_unset=True))
        all_pages = []
        for page in form.pages:
            all_pages.append(_update_page(updated, page, session))

        for page in updated.pages:
            if page not in all_pages:
                session.delete(page)                
        session.commit()
        return FSFormViewModel.model_validate(updated)
    

def _update_page(form: FSFormModel, page: UpdatePageRequestModel, session: Session):
    if page.id is None:
        return _create_new_page(form, page, session)
    existing_page = None
    for p in form.pages:
        if p.id == page.id:
            existing_page = p
            break
    if existing_page is None:
        raise HTTPException(status_code=404, detail='Page not found')
    
    updated = existing_page.sqlmodel_update(page.model_dump(exclude_unset=True))
    _update_page_fields(updated, page.fields, session)
    return existing_page 
        
def _update_page_fields(page: FSPageModel, fields: list[UpdateFieldRequestModel], session: Session):
    all_fields = []
    for f in fields:
        if f.id is None:
            all_fields.append(_create_new_field(f, page, session))
        else:
            existing_field = None
            for e_f in page.fields:
                if e_f.id == f.id:
                    existing_field = e_f
                    break
            updated_field = existing_field.sqlmodel_update(f.model_dump(exclude_unset=True))
            session.add(updated_field)    
            all_fields.append(updated_field)

    for f in page.fields:
        if f not in all_fields:
            session.delete(f)

def _create_new_page(form: FSFormModel, page: UpdatePageRequestModel, session: Session):
    new_page = FSPageModel.model_validate(page.model_dump(exclude_unset=True))
    new_page.form = form
    session.add(new_page)
    _update_page_fields(new_page, page.fields, session)
    return new_page

def _create_new_field(field: UpdateFieldRequestModel, page: FSPageModel, session: Session):
    new_field = FSFieldModel.model_validate(field.model_dump(exclude_unset=True))
    new_field.page = page
    session.add(new_field)
    return new_field
    




