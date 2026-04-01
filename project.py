import streamlit as st
import numpy as np
import matplotlib.pyplot as plt

st.set_page_config(page_title="AQI Dashboard", layout="wide")

# 🔥 Custom CSS (Glass effect)
st.markdown("""
    <style>
    .stApp {
        background: linear-gradient(135deg, #1f4037, #99f2c8);
    }
    .box {
        background: rgba(255,255,255,0.1);
        padding: 20px;
        border-radius: 15px;
        backdrop-filter: blur(10px);
        color: white;
    }
    </style>
""", unsafe_allow_html=True)

# Title
st.title("🌍 Air Quality Intelligence Dashboard")

# City input
city = st.text_input("📍 Enter City Name")

# Input fields
st.subheader("Enter Pollution Levels")

col1, col2, col3 = st.columns(3)

with col1:
    pm25 = st.number_input("PM2.5", 0.0)
    pm10 = st.number_input("PM10", 0.0)

with col2:
    no2 = st.number_input("NO2", 0.0)
    so2 = st.number_input("SO2", 0.0)

with col3:
    co = st.number_input("CO", 0.0)
    o3 = st.number_input("O3", 0.0)

# Prediction function
def predict_aqi(data):
    return int(sum(data)/len(data))

# AQI suggestion
def get_suggestion(aqi):
    if aqi <= 50:
        return "Air quality is good 😊"
    elif aqi <= 100:
        return "Acceptable, but sensitive people be careful 😷"
    elif aqi <= 200:
        return "Reduce outdoor activity ⚠️"
    else:
        return "Stay indoors! 🚫"

# Button
if st.button("🚀 Predict AQI"):

    data = [pm25, pm10, no2, so2, co, o3]
    aqi = predict_aqi(data)

    # Category
    if aqi <= 50:
        category = "Good 🟢"
    elif aqi <= 100:
        category = "Moderate 🟡"
    elif aqi <= 200:
        category = "Poor 🔴"
    else:
        category = "Hazardous ⚫"

    # Result Box
    st.markdown(f"""
    <div class="box">
        <h2>📊 AQI Result</h2>
        <h3>City: {city}</h3>
        <h1>AQI: {aqi}</h1>
        <h2>{category}</h2>
        <p>💡 {get_suggestion(aqi)}</p>
    </div>
    """, unsafe_allow_html=True)

    # 📈 Graph
    pollutants = ['PM2.5','PM10','NO2','SO2','CO','O3']
    values = data

    fig, ax = plt.subplots()
    ax.bar(pollutants, values)
    ax.set_title("Pollutant Levels")

    st.pyplot(fig)