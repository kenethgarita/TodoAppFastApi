from pydantic import BaseModel

class TareaInput(BaseModel):
    titulo: str
    

class TareaOutput(BaseModel):
    id: int
    titulo: str
    completada: bool
    
    model_config = {"from_attributes": True}