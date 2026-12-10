# Chest X-Ray Pneumonia Classifier

A transfer learning project that classifies frontal chest X-ray images as **NORMAL** or **PNEUMONIA** using a pretrained **MobileNetV2** model (TensorFlow / Keras), served through a **FastAPI** backend and an interactive **3D React + Three.js** frontend.

> **Educational use only.** This project is a learning exercise in transfer learning. It is not a medical device and must never be used for medical decisions.

---

## Demo

<video src="../Screen%20Recording%202026-12-10%20141846.mp4" controls width="100%"></video>

[Watch Screen Recording](../Screen%20Recording%202026-12-10%20141846.mp4)

---

## Project Structure

```text
X_ray_project/
├── frontend/                          # 3D Grey & White React + Vite + Three.js UI
│   ├── src/
│   │   ├── components/
│   │   │   ├── ThreeScene.tsx         # Interactive 3D WebGL backdrop
│   │   │   ├── XRayScanner3D.tsx      # 3D tilt upload card & laser scanline
│   │   │   └── ResultPanel.tsx        # Animated radial confidence gauge & bars
│   │   ├── api.ts                     # /api/v1/health and /api/v1/predict client
│   │   ├── App.tsx                    # Main workspace & session scan history
│   │   └── index.css                  # Grey-and-white 3D styles & keyframes
│   ├── vercel.json                    # Vercel SPA deployment config
│   └── package.json
│
└── pneumonia-xray-classifier/
    ├── app.py                         # Hugging Face Spaces entry point (Gradio + FastAPI)
    ├── Dockerfile                     # Container build for the API
    ├── pyproject.toml                 # uv / Python project metadata
    ├── requirements.txt               # Runtime dependencies
    ├── requirements-dev.txt           # Testing dependencies
    ├── .env.example                   # Optional MODEL_PATH / LABELS_PATH overrides
    │
    ├── model_training/                # Machine learning pipeline
    │   ├── config.py                  # Paths, hyperparameters, and API limits
    │   ├── data.py                    # Dataset loading and class weights
    │   ├── model.py                   # MobileNetV2 two-stage model definition
    │   ├── train.py                   # Head training + fine-tuning pipeline
    │   ├── evaluate.py                # Test-set metrics and confusion matrix
    │   └── inference.py               # Image preprocessing and prediction
    │
    ├── backend/                       # FastAPI application
    │   ├── main.py                    # App factory, CORS, startup model loading
    │   ├── schemas.py                 # Pydantic request/response models
    │   └── routers/
    │       ├── health.py              # GET  /api/v1/health
    │       └── predict.py             # POST /api/v1/predict
    │
    ├── models/                        # Trained artifacts
    │   ├── pneumonia_mobilenetv2.keras
    │   └── labels.json
    │
    └── reports/                       # Evaluation outputs
        ├── metrics.json
        └── classification_report.txt
```

---

## 1. Local Setup

### Backend (`pneumonia-xray-classifier/`)
```powershell
uv sync
```
*(Or with `pip`: `python -m venv .venv`, activate it, and run `pip install -r requirements.txt`.)*

### Frontend (`frontend/`)
```powershell
cd ..\frontend
npm install
```

---

## 2. Train & Evaluate (Optional)

If you have the Kaggle Chest X-Ray dataset in `data/chest_xray/` (`train/` and `test/`):

```powershell
# Train two-stage MobileNetV2 model
uv run python -m model_training.train

# Evaluate on the test set
uv run python -m model_training.evaluate
```

Trained artifacts are saved to `models/` and evaluation metrics to `reports/`.

---

## 3. Run Locally

Open two terminals:

**Terminal 1 — FastAPI Backend** (from `pneumonia-xray-classifier/`):
```powershell
uv run python -m uvicorn backend.main:app --reload
```
- Swagger UI: `http://127.0.0.1:8000/docs`
- Health check: `GET http://127.0.0.1:8000/api/v1/health`
- Predict: `POST http://127.0.0.1:8000/api/v1/predict` (JPEG or PNG, max 10 MB)

**Terminal 2 — 3D Frontend** (from `frontend/`):
```powershell
npm run dev
```
Open `http://localhost:5173` in your browser.

---

## 4. Deployment

### Backend on Hugging Face Spaces (Free Tier)
1. Create a new Space on Hugging Face with **SDK: Gradio** (Blank) and **CPU Basic (Free)** hardware.
2. Upload `app.py`, `requirements.txt`, `backend/`, `model_training/`, and `models/`.
3. Once running, copy the Space URL: `https://<username>-<space-name>.hf.space`.

### Frontend on Vercel
1. Deploy the `frontend/` directory to Vercel (configured via `frontend/vercel.json`).
2. Add the environment variable `VITE_API_URL=https://<username>-<space-name>.hf.space` in Vercel and redeploy.

---

## Limitations

- The source dataset consists mostly of pediatric patients (ages 1 to 5) and may not generalize to other populations.
- The dataset is imbalanced; inspect sensitivity, specificity, and the confusion matrix in `reports/metrics.json` rather than accuracy alone.
- Not clinically validated.
