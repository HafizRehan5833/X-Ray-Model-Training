"""Request and response models returned by the API."""
from pydantic import BaseModel, Field


class HealthResponse(BaseModel):
    status: str = Field(..., examples=["ok"])
    model_loaded: bool


class PredictionResponse(BaseModel):
    prediction: str = Field(..., examples=["PNEUMONIA"])
    pneumonia_probability: float = Field(..., ge=0, le=1)
    confidence: float = Field(..., ge=0, le=1)
    disclaimer: str
