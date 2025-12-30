from fastapi import FastAPI, Depends, HTTPException, Security
from fastapi.security import OAuth2PasswordRequestForm, OAuth2PasswordBearer
from sqlalchemy.orm import Session

from database import engine, SessionLocal
import models, schemas
from auth import hash_password, verify_password, create_access_token, get_current_user


app = FastAPI()

# =====================
# Create tables
# =====================
models.Base.metadata.create_all(bind=engine)

# =====================
# DB dependency
# =====================
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

# =====================
# OAuth2 scheme (Swagger lock ke liye)
# =====================
oauth2_scheme = OAuth2PasswordBearer(tokenUrl="login")

# =====================
# Test route
# =====================
@app.get("/")
def root():
    return {"message": "DevVault Pro Backend Running 🚀"}

# =====================
# SIGNUP
# =====================
@app.post("/signup")
def signup(user: schemas.UserCreate, db: Session = Depends(get_db)):
    existing_user = db.query(models.User).filter(
        models.User.email == user.email
    ).first()

    if existing_user:
        raise HTTPException(status_code=400, detail="Email already registered")

    hashed_pw = hash_password(user.password)

    new_user = models.User(
        email=user.email,
        password=hashed_pw
    )

    db.add(new_user)
    db.commit()
    db.refresh(new_user)

    return {"message": "User created successfully"}

# =====================
# LOGIN
# =====================
@app.post("/login")
def login(
    form_data: OAuth2PasswordRequestForm = Depends(),
    db: Session = Depends(get_db)
):
    db_user = db.query(models.User).filter(
        models.User.email == form_data.username
    ).first()

    if not db_user or not verify_password(form_data.password, db_user.password):
        raise HTTPException(status_code=401, detail="Invalid credentials")

    token = create_access_token({"user_id": db_user.id})

    return {
        "access_token": token,
        "token_type": "bearer"
    }

# =====================
# GET MY PROJECTS
# =====================
@app.get("/projects", response_model=list[schemas.ProjectResponse])
def get_projects(
    token: str = Security(oauth2_scheme),
    db: Session = Depends(get_db)
):
    user_id = get_current_user(token)

    projects = db.query(models.Project).filter(
        models.Project.owner_id == user_id
    ).all()

    return projects

# # =====================
# # CREATE PROJECT
# # =====================
# @app.post("/projects")
# def create_project(
#     project: schemas.ProjectCreate,
#     token: str = Security(oauth2_scheme),
#     db: Session = Depends(get_db)
# ):
#     user_id = get_current_user(token)

#     new_project = models.Project(
#         title=project.title,
#         description=project.description,
#         tech_stack=project.tech_stack,
#         owner_id=user_id
#     )

#     db.add(new_project)
#     db.commit()
#     db.refresh(new_project)

#     return {"message": "Project created successfully 🚀"}

@app.post("/projects", response_model=schemas.ProjectResponse)
def create_project(
    project: schemas.ProjectCreate,
    token: str = Security(oauth2_scheme),
    db: Session = Depends(get_db)
):
    user_id = get_current_user(token)

    new_project = models.Project(
        title=project.title,
        description=project.description,
        tech_stack=project.tech_stack,
        owner_id=user_id
    )

    db.add(new_project)
    db.commit()
    db.refresh(new_project)

    return new_project


# =====================
# UPDATE PROJECT ✅ (FIXED – NO DECORATOR ERROR)
# =====================
@app.put("/projects/{project_id}")
def update_project(
    project_id: int,
    project: schemas.ProjectUpdate,
    token: str = Security(oauth2_scheme),
    db: Session = Depends(get_db)
):
    user_id = get_current_user(token)

    db_project = db.query(models.Project).filter(
        models.Project.id == project_id
    ).first()

    if not db_project:
        raise HTTPException(status_code=404, detail="Project not found")

    if db_project.owner_id != user_id:
        raise HTTPException(status_code=403, detail="Not authorized")

    db_project.title = project.title
    db_project.description = project.description
    db_project.tech_stack = project.tech_stack

    db.commit()
    db.refresh(db_project)

    return {"message": "Project updated successfully ✅"}


# =====================
# DELETE PROJECT
# =====================
@app.delete("/projects/{project_id}")
def delete_project(
    project_id: int,
    token: str = Security(oauth2_scheme),
    db: Session = Depends(get_db)
):
    user_id = get_current_user(token)

    project = db.query(models.Project).filter(
        models.Project.id == project_id
    ).first()

    if not project:
        raise HTTPException(status_code=404, detail="Project not found")

    if project.owner_id != user_id:
        raise HTTPException(status_code=403, detail="Not authorized")

    db.delete(project)
    db.commit()

    return {"message": "Project deleted successfully 🗑️"}
