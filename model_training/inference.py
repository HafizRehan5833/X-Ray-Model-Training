"""Image preprocessing and prediction, shared by the API and the tests."""
import io
import json

import numpy as np
from PIL import Image

from model_training import config


def load_labels(path=config.LABELS_PATH):
    with open(path) as f:
        return json.load(f)


def preprocess_image(image_bytes):
    """Decode bytes into a float32 array of shape (1, 224, 224, 3). Raises ValueError if invalid."""
    try:
        image = Image.open(io.BytesIO(image_bytes)).convert("RGB")
    except Exception as exc:
        raise ValueError("Could not read the image. Upload a valid JPEG or PNG.") from exc

    image = image.resize(config.IMG_SIZE)
    # Pixels stay in 0-255. The model's Rescaling layer handles normalization.
    return np.asarray(image, dtype=np.float32)[np.newaxis, ...]


def predict_image(model, labels, image_bytes):
    """Run the model on raw image bytes and return a plain dict."""
    x = preprocess_image(image_bytes)
    prob_pneumonia = float(model.predict(x, verbose=0)[0][0])

    if prob_pneumonia >= config.DECISION_THRESHOLD:
        label, confidence = labels[1], prob_pneumonia
    else:
        label, confidence = labels[0], 1 - prob_pneumonia

    return {
        "prediction": label,
        "pneumonia_probability": round(prob_pneumonia, 4),
        "confidence": round(confidence, 4),
    }
