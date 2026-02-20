from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from app.database import get_db, engine
from app.models import Tarea, Base
from app.schemas import TareaInput, TareaOutput

Base.metadata.create_all(bind=engine)

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins = ["*"],
    allow_methods = ["*"],
    allow_headers = ["*"]
)   

@app.get("/tareas", response_model=list[TareaOutput])
def obtener_tareas(db: Session = Depends(get_db)):
    return db.query(Tarea).all()

@app.post("/tareas", response_model=TareaOutput)
def crear_tarea(tarea: TareaInput, db: Session = Depends(get_db)):
    nueva = Tarea(titulo = tarea.titulo)
    db.add(nueva)
    db.commit()
    db.refresh(nueva)
    return nueva

@app.patch("/tareas/{id}/completar", response_model=TareaOutput)
def completar_tarea(id: int, db: Session = Depends(get_db)):
    tarea = db.query(Tarea).filter(Tarea.id == id).first()
    if not tarea:
        raise HTTPException(status_code=404, detail="Tarea no encontrada")
    tarea.completada = not tarea.completada
    db.commit()
    db.refresh(tarea)
    return tarea
    

@app.delete("/tareas/{id}")
def eliminar_tarea(id: int, db: Session = Depends(get_db)):
   tarea = db.query(Tarea).filter(Tarea.id == id).first()
   if not tarea:
       raise HTTPException(status_code=404, detail="Tarea no encontrada")
   db.delete(tarea)
   db.commit()
   return {"ok": True}