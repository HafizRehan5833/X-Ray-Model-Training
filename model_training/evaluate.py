"""
Evaluate a trained model on the test set.

Run from the project root after training:  python -m model_training.evaluate
"""
import json

import numpy as np
from sklearn.metrics import classification_report, confusion_matrix
from tensorflow import keras

from model_training import config
from model_training.data import load_test_dataset
from model_training.inference import load_labels


def evaluate_model(model, test_ds, class_names):
    """Return (metrics dict, classification report text)."""
    results = model.evaluate(test_ds, return_dict=True, verbose=0)

    y_true = np.concatenate([y.numpy() for _, y in test_ds]).astype(int).ravel()
    y_prob = model.predict(test_ds, verbose=0).ravel()
    y_pred = (y_prob >= config.DECISION_THRESHOLD).astype(int)

    cm = confusion_matrix(y_true, y_pred, labels=[0, 1])
    tn, fp, fn, tp = cm.ravel()

    metrics = {k: float(v) for k, v in results.items()}
    metrics.update(
        {
            "sensitivity": float(tp / (tp + fn)),  # share of PNEUMONIA cases caught
            "specificity": float(tn / (tn + fp)),  # share of NORMAL cases cleared
            "confusion_matrix": cm.tolist(),       # rows = actual, cols = predicted
        }
    )
    report = classification_report(y_true, y_pred, target_names=class_names)
    return metrics, report


def save_report(metrics, report):
    config.REPORTS_DIR.mkdir(parents=True, exist_ok=True)
    with open(config.METRICS_PATH, "w") as f:
        json.dump(metrics, f, indent=2)
    with open(config.REPORT_TEXT_PATH, "w") as f:
        f.write(report)
    print(f"Saved metrics to {config.METRICS_PATH}")


def main():
    model = keras.models.load_model(config.MODEL_PATH)
    class_names = load_labels()
    test_ds = load_test_dataset()
    metrics, report = evaluate_model(model, test_ds, class_names)
    save_report(metrics, report)
    print(f"Sensitivity: {metrics['sensitivity']:.3f}")
    print(f"Specificity: {metrics['specificity']:.3f}")
    print(report)


if __name__ == "__main__":
    main()
