
from datetime import datetime
from pydantic import BaseModel
from sqlmodel import Field, Relationship, SQLModel
from ..models.form import FSFormModel


class TemplateLinkBase(SQLModel):
    id: int | None = Field(default=None, title='Template Link ID', primary_key=True)
    link: str = Field(title= 'Template Link', index=True)
    form_id: int | None = Field(default=None, nullable=False, title='Template Link Form ID', foreign_key='fsformmodel.id')
    revoked: bool = Field(default=False, nullable=False, title='Template Link revoked')
    expires: datetime | None = Field(default=None, title='Template Link Expires')

class TemplateLink(TemplateLinkBase, table=True):
    form: FSFormModel = Relationship()


class TemplateLinkView(BaseModel):
    link: str = Field(title="Template Link")
    expires: datetime | None = Field(title='Template Link Expires')