# 🌍 Air Quality Dashboard

## 📌 Overview
This project is an advanced, AI-inspired web application that evaluates and computes the Air Quality Index (AQI) using pollutant data. It features a completely decoupled architecture with a premium, glassmorphic frontend and a robust Python FastAPI backend.

---

## 🚀 Features
- **🌐 High-End User Interface**: A beautifully designed, ultra-modern frontend using TailwindCSS and custom styling.
- **📡 Real-Time Live Data**: Automatically fetches actual, live pollution levels and city coordinates via the Open-Meteo Geocoding & Air Quality APIs.
- **📊 Dynamic AQI Engine**: Accurately computes and categorizes air quality dynamically between the UI and backend. 
- **💡 Smart Health Suggestions**: Dynamic recommendations based on current atmospheric conditions.
- **⚙️ Decoupled Architecture**: Clean separation of concerns with a standalone frontend and a dedicated Python FastAPI backend.

---

## 🛠️ Technologies Used
**Frontend:**
- HTML5 / Custom Object-Oriented JS
- Tailwind CSS
- Advanced CSS (Glassmorphism, animations)

**Backend:**
- Python 3
- FastAPI & Uvicorn
- Pydantic

---

## 📂 Project Structure
```text
air-quality-dashboard/
├── backend/
│   └── main.py          <-- Python FastAPI Engine
├── frontend/            <-- Web Application UI
│   ├── index.html
│   ├── css/
│   │   └── styles.css
│   └── js/
│       ├── app.js
│       └── tailwind-config.js
└── README.md
```

---

## ▶️ How to Run the Project

Since this project uses a decoupled architecture, you need to start the **Backend** and the **Frontend** separately.

### 1. Install Requirements
Make sure you have installed the necessary Python backend dependencies. Run this in your terminal:
```bash
pip install fastapi uvicorn pydantic
```

### 2. Start the Backend API (Terminal 1)
Open a terminal in the main project folder and run:
```bash
cd backend
python main.py
```
*(Keep this terminal running. The engine will host locally at `http://localhost:8000`)*

### 3. Start the Frontend UI (Terminal 2)
Open a **new, separate** terminal in the main project folder and run:
```bash
cd frontend
python -m http.server 3000
```

### 4. Access the Dashboard
Open your web browser and navigate directly to:
👉 **http://localhost:3000**

*(Type any real city into the search bar, hit "Enter", and watch the live data flow in!)*
