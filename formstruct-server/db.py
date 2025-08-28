from sqlalchemy import Engine
from sqlmodel import SQLModel, create_engine
from .models.user import FSUserModel
from .models.form import FSFormModel, FSPageModel, FSFieldModel

g_engine: Engine = None

def open_engine(sql_url):
    global g_engine
    if g_engine is None:        
        g_engine = create_engine(sql_url, echo=False)
    return g_engine

def setup(sql_url):    
    engine = open_engine(sql_url)    
    SQLModel.metadata.create_all(engine)
        