from pathlib import Path
import json
import io

import joblib
import pandas as pd
from fastapi import FastAPI, HTTPException, UploadFile, File, Form
from fastapi.middleware.cors import CORSMiddleware

BASE_DIR = Path(__file__).resolve().parent
MODEL_DIR = BASE_DIR / "models"

with open(MODEL_DIR / "model_metadata.json") as f:
    metadata = json.load(f)

models = {
    "cm1": joblib.load(MODEL_DIR / "cm1_model.joblib"),
    "jm1": joblib.load(MODEL_DIR / "jm1_model.joblib"),
}

app = FastAPI(title="DefectAI API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:8080",
        "http://127.0.0.1:8080",
    ],
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def home():
    return {"message": "DefectAI API is running"}

@app.get("/api/models")
def get_models():
    return {
        "available_models": list(models.keys()),
        "algorithm": metadata.get("algorithm", "Random Forest"),
        "threshold": metadata.get("threshold", 0.30),
    }

@app.post("/api/analyze")
async def analyze_csv(
    file: UploadFile = File(...),
    dataset: str = Form(...)
):
    dataset = dataset.lower()

    if dataset not in models:
        raise HTTPException(status_code=400, detail="Choose CM1 or JM1")

    if not file.filename or not file.filename.lower().endswith(".csv"):
        raise HTTPException(status_code=400, detail="Upload a CSV file")

    try:
        contents = await file.read()
        df = pd.read_csv(io.BytesIO(contents))
    except Exception:
        raise HTTPException(status_code=400, detail="Could not read CSV file")

    if df.empty:
        raise HTTPException(status_code=400, detail="CSV file has no data rows")

    df.columns = [str(c).strip().lstrip("\ufeff") for c in df.columns]

    expected = metadata.get(f"{dataset}_features", [])
    missing = [name for name in expected if name not in df.columns]

    if missing:
        raise HTTPException(
            status_code=400,
            detail={
                "message": "Required model columns are missing",
                "missing_columns": missing,
            },
        )

    features = df[expected].apply(pd.to_numeric, errors="coerce")

    if features.isnull().any().any():
        bad_columns = features.columns[features.isnull().any()].tolist()
        raise HTTPException(
            status_code=400,
            detail={
                "message": "Missing or non-numeric feature values found",
                "columns": bad_columns,
            },
        )

    try:
        probabilities = models[dataset].predict_proba(features)[:, 1]
    except Exception as exc:
        raise HTTPException(
            status_code=500,
            detail=f"Model prediction failed: {str(exc)}",
        )

    threshold = float(metadata.get("threshold", 0.30))
    results = []

    for index, probability in enumerate(probabilities):
        probability = float(probability)
        defective = probability >= threshold

        risk = (
            "High" if probability >= 0.70
            else "Medium" if defective
            else "Low"
        )

        results.append({
            "module": f"module-{index + 1:04d}",
            "prediction": "Defective" if defective else "Non-defective",
            "defect_probability": round(probability, 4),
            "risk": risk,
        })

    defective_count = sum(
        r["prediction"] == "Defective" for r in results
    )

    return {
        "dataset": dataset.upper(),
        "algorithm": metadata.get("algorithm", "Random Forest"),
        "total_modules": len(results),
        "defective": defective_count,
        "non_defective": len(results) - defective_count,
        "high_risk": sum(r["risk"] == "High" for r in results),
        "medium_risk": sum(r["risk"] == "Medium" for r in results),
        "low_risk": sum(r["risk"] == "Low" for r in results),
        "threshold": threshold,
        "predictions": results,
    }
