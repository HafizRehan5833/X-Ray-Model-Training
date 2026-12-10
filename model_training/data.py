"""Load the chest X-ray dataset as tf.data pipelines."""
import glob
import os

import tensorflow as tf
from tensorflow import keras

from model_training import config


def _common_kwargs():
    return dict(
        image_size=config.IMG_SIZE,
        batch_size=config.BATCH_SIZE,
        label_mode="binary",  # one label per image: NORMAL=0, PNEUMONIA=1
        color_mode="rgb",     # X-rays are grayscale; RGB gives the 3 channels MobileNetV2 needs
    )


def _prefetch(ds):
    return ds.cache().prefetch(tf.data.AUTOTUNE)


def load_datasets():
    """Return (train_ds, val_ds, class_names). Validation is split from train/."""
    train_ds = keras.utils.image_dataset_from_directory(
        str(config.TRAIN_DIR),
        validation_split=config.VALIDATION_SPLIT,
        subset="training",
        seed=config.SEED,  # must match the validation subset's seed
        **_common_kwargs(),
    )
    val_ds = keras.utils.image_dataset_from_directory(
        str(config.TRAIN_DIR),
        validation_split=config.VALIDATION_SPLIT,
        subset="validation",
        seed=config.SEED,
        shuffle=False,
        **_common_kwargs(),
    )
    # class_names must be read before cache/prefetch, which drops the attribute.
    class_names = train_ds.class_names
    return _prefetch(train_ds), _prefetch(val_ds), class_names


def load_test_dataset():
    """Return the held-out test set. shuffle=False keeps predictions aligned with labels."""
    ds = keras.utils.image_dataset_from_directory(
        str(config.TEST_DIR),
        shuffle=False,
        **_common_kwargs(),
    )
    return _prefetch(ds)


def count_images(folder):
    return len(glob.glob(os.path.join(str(folder), "*")))


def compute_class_weights():
    """Balanced weights so the smaller class counts more in the loss."""
    n_normal = count_images(config.TRAIN_DIR / "NORMAL")
    n_pneumonia = count_images(config.TRAIN_DIR / "PNEUMONIA")
    total = n_normal + n_pneumonia
    weights = {
        0: total / (2 * n_normal),
        1: total / (2 * n_pneumonia),
    }
    print(f"Training counts: NORMAL={n_normal}, PNEUMONIA={n_pneumonia}")
    print(f"Class weights: {weights}")
    return weights
