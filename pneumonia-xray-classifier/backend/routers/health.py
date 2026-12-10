from fastapi import APIRouter, Request

from backend.schemas import HealthResponse

router = APIRouter(tags=["health"])


@router.get("/health", response_model=HealthResponse)
def health(request: Request):
    model_loaded = getattr(request.app.state, "model", None) is not None
    return HealthResponse(status="ok", model_loaded=model_loaded)
