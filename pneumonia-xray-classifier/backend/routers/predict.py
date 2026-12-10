from fastapi import APIRouter, File, HTTPException, Request, UploadFile

from backend.schemas import PredictionResponse
from model_training import config
from model_training.inference import predict_image

router = APIRouter(tags=["prediction"])


@router.post("/predict", response_model=PredictionResponse)
def predict(request: Request, file: UploadFile = File(...)):
    if file.content_type not in config.ALLOWED_IMAGE_TYPES:
        raise HTTPException(status_code=415, detail="Only JPEG or PNG images are allowed.")

    contents = file.file.read()
    if len(contents) > config.MAX_UPLOAD_BYTES:
        raise HTTPException(status_code=413, detail="File is too large (max 10 MB).")

    try:
        result = predict_image(request.app.state.model, request.app.state.labels, contents)
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc))

    return PredictionResponse(**result, disclaimer=config.DISCLAIMER)
