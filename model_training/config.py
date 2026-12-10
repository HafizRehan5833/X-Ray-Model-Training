"""Central place for all paths, hyperparameters and API settings."""
import os
from pathlib import Path

ROOT_DIR = Path(__file__).resolve().parent.parent

# --- Data -------------------------------------------------------------------
DATA_DIR = ROOT_DIR / "data" / "chest_xray"
TRAIN_DIR = DATA_DIR / "train"
TEST_DIR = DATA_DIR / "test"

# Folder names double as class labels. Alphabetical order gives NORMAL=0, PNEUMONIA=1.
CLASS_NAMES = ["NORMAL", "PNEUMONIA"]

# --- Artifacts --------------------------------------------------------------
MODEL_DIR = ROOT_DIR / "models"
MODEL_PATH = Path(os.getenv("MODEL_PATH", MODEL_DIR / "pneumonia_mobilenetv2.keras"))
LABELS_PATH = Path(os.getenv("LABELS_PATH", MODEL_DIR / "labels.json"))

REPORTS_DIR = ROOT_DIR / "reports"
METRICS_PATH = REPORTS_DIR / "metrics.json"
REPORT_TEXT_PATH = REPORTS_DIR / "classification_report.txt"

# --- Data pipeline ----------------------------------------------------------
IMG_SIZE = (224, 224)          # MobileNetV2's expected input size
BATCH_SIZE = 32
SEED = 123
VALIDATION_SPLIT = 0.2         # fraction of train/ held out for validation
DECISION_THRESHOLD = 0.5       # probability above which we predict PNEUMONIA

# --- Training ---------------------------------------------------------------
DROPOUT_RATE = 0.3
HEAD_EPOCHS = 10               # stage 1: train only the new head
FINE_TUNE_EPOCHS = 5           # stage 2: additional epochs with top layers unfrozen
FINE_TUNE_LAYERS = 30          # number of top MobileNetV2 layers to unfreeze
HEAD_LEARNING_RATE = 1e-3
FINE_TUNE_LEARNING_RATE = 1e-5
EARLY_STOPPING_PATIENCE = 3

# --- API --------------------------------------------------------------------
MAX_UPLOAD_BYTES = 10 * 1024 * 1024
ALLOWED_IMAGE_TYPES = ("image/jpeg", "image/png")
DISCLAIMER = (
    "Educational project only. This is not a medical diagnosis. "
    "Consult a qualified doctor for any medical concern."
)
