from pydantic import BaseModel, Field

class JobCreate(BaseModel):
    title: str = Field(min_length=1, max_length=200)
    description: str = Field(min_length=20)

class JobOut(JobCreate):
    id: int
    class Config:
        from_attributes = True
