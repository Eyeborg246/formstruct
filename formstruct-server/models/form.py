from pydantic import BaseModel, Field as PField
from sqlmodel import Relationship, SQLModel, Field

class FSFieldBase(SQLModel):
    label: str = Field(title = 'Field Label')
    fieldtype: int = Field(title = 'Field Type')

class FSPageBase(SQLModel):    
    title: str = Field(title = 'Page Title')

class FSFormBase(SQLModel):
    title: str = Field(title = 'Form Title')


class FSFieldModel(FSFieldBase, table=True):
    id: int | None = Field(default=None, primary_key=True)
    page_id: int | None = Field(default=None, nullable=False, foreign_key="fspagemodel.id")
    page: "FSPageModel" = Relationship(back_populates="fields")

class FSPageModel(FSPageBase, table=True):
    id: int | None = Field(default=None, primary_key=True)
    form_id: int | None = Field(default=None, nullable=False, foreign_key="fsformmodel.id")
    form: "FSFormModel" = Relationship(back_populates="pages")
    fields: list[FSFieldModel] = Relationship(back_populates="page")

class FSFormModel(FSFormBase, table=True):
    id: int | None = Field(default=None, primary_key=True)
    user_id: int | None = Field(default=None, nullable=False, foreign_key="fsusermodel.id")
    pages: list[FSPageModel] = Relationship(back_populates="form")


class CreateFieldModel(FSFieldBase):
    pass

class CreatePageModel(FSPageBase):
    fields: list[CreateFieldModel] = []

class CreateFormRequestModel(FSFormBase):    
    pages: list[CreatePageModel] = []

class UpdateFormRequestModel(FSFormBase):
    id: int = Field(title = 'Form ID'),
    pages: list['UpdatePageRequestModel'] = []

class UpdatePageRequestModel(FSPageBase):
    id: int | None = Field(default=None, title = 'Page ID')
    fields: list['UpdateFieldRequestModel'] = []

class UpdateFieldRequestModel(FSFieldBase):
    id: int | None = Field(default=None, title = 'Field ID')


class FSFieldViewModel(BaseModel):
    model_config = { 'from_attributes': True }
    id: int
    label: str
    fieldtype: int

class FSPageViewModel(BaseModel):
    model_config = { 'from_attributes': True }
    id: int
    title: str
    fields: list[FSFieldViewModel]

class FSFormViewModel(BaseModel):
    model_config = { 'from_attributes': True }
    id: int
    title: str
    user_id: int
    pages: list[FSPageViewModel]
    


