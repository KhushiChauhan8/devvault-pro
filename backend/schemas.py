from pydantic import BaseModel

class UserCreate(BaseModel):
    email: str
    password: str

class UserLogin(BaseModel):
    email: str
    password: str

class ProjectCreate(BaseModel):
    title: str
    description: str
    tech_stack: str

class ProjectResponse(ProjectCreate):
    id: int

    class Config:
        from_attributes = True


class ProjectCreate(BaseModel):
    title: str
    description: str
    tech_stack: str

class ProjectUpdate(BaseModel):
    title: str
    description: str
    tech_stack: str


class ProjectResponse(BaseModel):
    id: int
    title: str
    description: str
    tech_stack: str

    class Config:
        from_attributes = True
