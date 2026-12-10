"""
Training pipeline.

Stage 1: train only the new head on frozen MobileNetV2 features.
Stage 2: unfreeze the top layers of MobileNetV2 and fine-tune at a low learning rate.

Run from the project root:  python -m model_training.train
"""
import json

import tensorflow as tf
from tensorflow import keras

from model_training import config
from model_training.data import compute_class_weights, load_datasets, load_test_dataset
from model_training.evaluate import evaluate_model, save_report
from model_training.model import build_model, compile_model, unfreeze_top_layers


def _early_stopping():
    return keras.callbacks.EarlyStopping(
        monitor="val_loss",
        patience=config.EARLY_STOPPING_PATIENCE,
        restore_best_weights=True,
    )


def main():
    tf.keras.utils.set_random_seed(config.SEED)

    train_ds, val_ds, class_names = load_datasets()
    class_weight = compute_class_weights()

    model, base = build_model()
    model.summary()

    # Stage 1: head only
    print("\n=== Stage 1: training the classification head ===")
    compile_model(model, config.HEAD_LEARNING_RATE)
    history_head = model.fit(
        train_ds,
        validation_data=val_ds,
        epochs=config.HEAD_EPOCHS,
        class_weight=class_weight,
        callbacks=[_early_stopping()],
    )

    # Stage 2: fine-tune the top layers
    print("\n=== Stage 2: fine-tuning the top layers ===")
    unfreeze_top_layers(base, config.FINE_TUNE_LAYERS)
    compile_model(model, config.FINE_TUNE_LEARNING_RATE)
    model.fit(
        train_ds,
        validation_data=val_ds,
        initial_epoch=len(history_head.epoch),
        epochs=config.HEAD_EPOCHS + config.FINE_TUNE_EPOCHS,
        class_weight=class_weight,
        callbacks=[_early_stopping()],
    )

    # Save the model and labels
    config.MODEL_DIR.mkdir(parents=True, exist_ok=True)
    model.save(config.MODEL_PATH)
    with open(config.LABELS_PATH, "w") as f:
        json.dump(class_names, f)
    print(f"\nSaved model to {config.MODEL_PATH}")

    # Evaluate on the held-out test set
    test_ds = load_test_dataset()
    metrics, report = evaluate_model(model, test_ds, class_names)
    save_report(metrics, report)
    print(report)


if __name__ == "__main__":
    main()
