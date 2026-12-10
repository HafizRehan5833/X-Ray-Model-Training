"""
FastAPI application entry point.

Run from the project root:  uvicorn backend.main:app --reload
"""
import sys
from contextlib import asynccontextmanager
from pathlib import Path

ROOT_DIR = Path(__file__).resolve().parent.parent
if str(ROOT_DIR) not in sys.path:
    sys.path.insert(0, str(ROOT_DIR))

import tensorflow as tf
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from backend.routers import health, predict
from model_training import config
from model_training.inference import load_labels


@asynccontextmanager
async def lifespan(app: FastAPI):
    app.state.model = tf.keras.models.load_model(config.MODEL_PATH)
    app.state.labels = load_labels()
    print(f"Loaded model from {config.MODEL_PATH}")
    yield
    app.state.model = None
    app.state.labels = None


def create_app():
    app = FastAPI(
        title="Chest X-Ray Pneumonia Classifier",
        version="1.0.0",
        description="Educational transfer learning demo. Not a medical diagnosis tool.",
        lifespan=lifespan,
    )
    app.add_middleware(
        CORSMiddleware,
        allow_origins=["*"],
        allow_credentials=False,
        allow_methods=["*"],
        allow_headers=["*"],
    )
    app.include_router(health.router, prefix="/api/v1")
    app.include_router(predict.router, prefix="/api/v1")
    return app


app = create_app()
