document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.getElementById('search-input');
    const cityNameEl = document.getElementById('city-name');
    const aqiValueEl = document.getElementById('aqi-value');
    const aqiStatusEl = document.getElementById('aqi-status');
    const statusPillEl = document.getElementById('status-pill');
    const lastUpdatedEl = document.getElementById('last-updated');

    const pollutants = {
        pm25: { val: document.getElementById('pm25-val'), slider: document.getElementById('pm25-slider') },
        pm10: { val: document.getElementById('pm10-val'), slider: document.getElementById('pm10-slider') },
        no2: { val: document.getElementById('no2-val'), slider: document.getElementById('no2-slider') },
        so2: { val: document.getElementById('so2-val'), slider: document.getElementById('so2-slider') },
        co: { val: document.getElementById('co-val'), slider: document.getElementById('co-slider') },
        o3: { val: document.getElementById('o3-val'), slider: document.getElementById('o3-slider') }
    };

    // Keep sliders and text values synced on manual adjust
    Object.keys(pollutants).forEach(key => {
        pollutants[key].slider.addEventListener('input', (e) => {
            pollutants[key].val.innerText = e.target.value;
            calculateOverallAQI(); // Re-calculate AQI if they tweak a slider manually
        });
    });

    const predictBtn = document.getElementById('predict-btn');
    if (predictBtn) {
        predictBtn.addEventListener('click', calculateOverallAQI);
    }

    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter' && searchInput.value.trim() !== '') {
            fetchRealtimeData(searchInput.value.trim());
        }
    });

    async function fetchRealtimeData(cityName) {
        cityNameEl.innerText = "Loading...";
        try {
            // 1. Geocoding API from Open-Meteo
            const geoRes = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cityName)}&count=1&language=en&format=json`);
            const geoData = await geoRes.json();

            if (!geoData.results || geoData.results.length === 0) {
                alert("⚠️ Please enter a valid city name.");
                cityNameEl.innerText = "Invalid City";
                return;
            }

            const { latitude, longitude, name, admin1 } = geoData.results[0];
            const displayLocation = admin1 ? `${name}, ${admin1}` : name;

            // 2. Air Quality API
            const aqiRes = await fetch(`https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${latitude}&longitude=${longitude}&current=pm10,pm2_5,carbon_monoxide,nitrogen_dioxide,sulphur_dioxide,ozone`);
            const aqiData = await aqiRes.json();
            const current = aqiData.current;

            cityNameEl.innerText = displayLocation;
            updatePollutant('pm25', current.pm2_5);
            updatePollutant('pm10', current.pm10);
            updatePollutant('no2', current.nitrogen_dioxide);
            updatePollutant('so2', current.sulphur_dioxide);
            updatePollutant('co', current.carbon_monoxide);
            updatePollutant('o3', current.ozone);

            lastUpdatedEl.innerText = `Updated just now`;
            calculateOverallAQI();

        } catch (error) {
            console.error("Error fetching data:", error);
            alert("Error fetching air quality data.");
            cityNameEl.innerText = "Fetch Error";
        }
    }

    function updatePollutant(key, value) {
        let numericVal = value || 0;
        numericVal = numericVal.toFixed(1);
        pollutants[key].val.innerText = numericVal;
        pollutants[key].slider.value = numericVal;
    }

    async function calculateOverallAQI() {
        // Send data to the Python FastAPI backend
        const payload = {
            pm25: parseFloat(pollutants.pm25.slider.value) || 0,
            pm10: parseFloat(pollutants.pm10.slider.value) || 0,
            no2: parseFloat(pollutants.no2.slider.value) || 0,
            so2: parseFloat(pollutants.so2.slider.value) || 0,
            co: parseFloat(pollutants.co.slider.value) || 0,
            o3: parseFloat(pollutants.o3.slider.value) || 0
        };

        try {
            // Using absolute URL so frontend can run on a completely separate port
            const response = await fetch('http://localhost:8000/predict', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            if (!response.ok) {
                console.error("Backend Error:", response.statusText);
                return;
            }

            const result = await response.json();
            
            const aqi = result.aqi;
            const category = result.category;
            const status = result.status;
            
            aqiValueEl.innerText = aqi;

            // Determine styling based on the status from backend
            let colorClass = "text-tertiary";
            let pillBg = "bg-tertiary";

            if (status === "Excellent") {
                colorClass = "text-primary";
                pillBg = "bg-primary";
            } else if (status === "Good") {
                colorClass = "text-tertiary";
                pillBg = "bg-tertiary";
            } else if (status === "Moderate") {
                colorClass = "text-yellow-400";
                pillBg = "bg-yellow-400";
            } else if (status === "Poor") {
                colorClass = "text-orange-500";
                pillBg = "bg-orange-500";
            } else { // Hazardous
                colorClass = "text-red-500";
                pillBg = "bg-red-500";
            }

            aqiStatusEl.innerText = category;
            
            // Update status pill to match color dynamically
            statusPillEl.className = `inline-flex items-center px-4 py-1.5 rounded-full border border-${pillBg.replace('bg-','')} ${colorClass} font-label text-xs font-bold uppercase tracking-widest ${pillBg}/10`;
            statusPillEl.innerHTML = `<span class="w-2 h-2 rounded-full ${pillBg} mr-2 animate-pulse"></span> Status: ${status}`;
            
            // Remove existing text color class and add new one
            aqiValueEl.className = `text-[9rem] font-headline font-bold leading-none tracking-tighter ${colorClass} drop-shadow-[0_0_25px_rgba(currentColor,0.5)] group-hover:scale-105 transition-transform duration-500`;

        } catch (error) {
            console.error("Failed to connect to Python backend:", error);
            alert("⚠️ The Python Backend Engine is currently OFFLINE. Please run 'python main.py' in the backend folder to see predictions!");
            aqiValueEl.innerText = "--";
        }
    }
});
