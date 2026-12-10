"""MobileNetV2-based transfer learning model."""
from tensorflow import keras
from tensorflow.keras import layers

from model_training import config


def build_model():
    """
    Return (model, base). `base` is the pretrained MobileNetV2 feature extractor.
    Only the layers we add are trainable at first (feature extraction).
    """
    augmentation = keras.Sequential(
        [
            layers.RandomRotation(0.05),
            layers.RandomZoom(0.1),
        ],
        name="augmentation",  # active only during training
    )

    base = keras.applications.MobileNetV2(
        input_shape=config.IMG_SIZE + (3,),
        include_top=False,       # drop ImageNet's 1000-class output layer
        weights="imagenet",      # use pretrained weights
    )
    base.trainable = False

    inputs = keras.Input(shape=config.IMG_SIZE + (3,))
    x = augmentation(inputs)
    # MobileNetV2 expects pixels in [-1, 1]. Keeping this in the model means
    # the saved model handles raw 0-255 images by itself.
    x = layers.Rescaling(1 / 127.5, offset=-1)(x)
    x = base(x, training=False)  # training=False keeps BatchNorm layers frozen
    x = layers.GlobalAveragePooling2D()(x)
    x = layers.Dropout(config.DROPOUT_RATE)(x)
    # Our own classification layer: one sigmoid output = P(PNEUMONIA)
    outputs = layers.Dense(1, activation="sigmoid")(x)

    return keras.Model(inputs, outputs, name="pneumonia_mobilenetv2"), base


def compile_model(model, learning_rate):
    model.compile(
        optimizer=keras.optimizers.Adam(learning_rate=learning_rate),
        loss="binary_crossentropy",
        metrics=[
            keras.metrics.BinaryAccuracy(name="accuracy"),
            keras.metrics.Precision(name="precision"),
            keras.metrics.Recall(name="recall"),
            keras.metrics.AUC(name="auc"),
        ],
    )


def unfreeze_top_layers(base, n_layers):
    """Make the last `n_layers` of MobileNetV2 trainable. BatchNorm stays frozen."""
    base.trainable = True
    for layer in base.layers[:-n_layers]:
        layer.trainable = False
    for layer in base.layers:
        if isinstance(layer, layers.BatchNormalization):
            layer.trainable = False
