import json
import joblib

from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.pipeline import Pipeline


# =========================================================
# LOAD TRAINING DATA
# =========================================================

with open(
    "data/intents.json",
    "r",
    encoding="utf-8"
) as file:

    data = json.load(file)


# =========================================================
# CREATE TRAINING ARRAYS
# =========================================================

sentences = []
labels = []


for intent in data["intents"]:

    for pattern in intent["patterns"]:

        sentences.append(pattern)

        labels.append(intent["tag"])


# =========================================================
# MACHINE LEARNING PIPELINE
# =========================================================

model = Pipeline([

    (
        "tfidf",
        TfidfVectorizer(

            lowercase=True,

            ngram_range=(1, 2),

            sublinear_tf=True,

            max_features=5000
        )
    ),

    (
        "classifier",

        LogisticRegression(

            max_iter=2000,

            C=5
        )
    )

])


# =========================================================
# TRAIN
# =========================================================

print("Training chatbot...")

model.fit(
    sentences,
    labels
)


# =========================================================
# SAVE MODEL
# =========================================================

joblib.dump(
    model,
    "models/intent_model.pkl"
)


print("Training completed.")

print(
    f"Training examples: {len(sentences)}"
)

print(
    f"Intents: {len(set(labels))}"
)