from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware
import uvicorn

app = FastAPI()

# Enable CORS so the local frontend can talk to the backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

class PollutantData(BaseModel):
    pm25: float
    pm10: float
    no2: float
    so2: float
    co: float
    o3: float

@app.post("/predict")
def predict_aqi(data: PollutantData):
    try:
        # Using the same calculation logic from project.py
        values = [data.pm25, data.pm10, data.no2, data.so2, data.co, data.o3]
        aqi = int(sum(values) / len(values))

        # Categorization logic
        if aqi <= 30:
            category = "Excellent"
            status = "Excellent"
            suggestion = "Air quality is excellent 😊. Perfect for outdoor activities!"
        elif aqi <= 50:
            category = "Good"
            status = "Good"
            suggestion = "Air quality is good 😊. Enjoy the outdoors."
        elif aqi <= 100:
            category = "Moderate"
            status = "Moderate"
            suggestion = "Acceptable, but sensitive people should be careful 😷."
        elif aqi <= 200:
            category = "Poor"
            status = "Poor"
            suggestion = "Pollution levels are high. Reduce outdoor activity ⚠️."
        else:
            category = "Hazardous"
            status = "Hazardous"
            suggestion = "Stay indoors! Air quality is dangerously low 🚫."

        return {
            "aqi": aqi,
            "category": category,
            "status": status,
            "suggestion": suggestion
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/")
def home():
    return {"status": "Air Quality Dashboard Backend API is running independently"}

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
