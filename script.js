const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const statusText = document.getElementById("statusText");

const weatherCard = document.getElementById("weatherCard");
const cityName = document.getElementById("cityName");
const dateText = document.getElementById("dateText");

const tempEl = document.getElementById("temp");
const conditionEl = document.getElementById("condition");
const humidityEl = document.getElementById("humidity");
const windEl = document.getElementById("wind");
const weatherIcon = document.getElementById("weatherIcon");

const feelsLikeEl = document.getElementById("feelsLike");
const minMaxEl = document.getElementById("minMax");
const uvIndexEl = document.getElementById("uvIndex");
const cloudEl = document.getElementById("cloud");

const pressureEl = document.getElementById("pressure");
const visibilityEl = document.getElementById("visibility");
const sunriseEl = document.getElementById("sunrise");
const sunsetEl = document.getElementById("sunset");

// 🔑 Your WeatherAPI.com key
const apiKey = "e3b086061a974f3db3b54929261702";

// Save last searched city
function saveCity(city) {
  localStorage.setItem("lastCity", city);
}

// Load last searched city
function loadCity() {
  return localStorage.getItem("lastCity");
}

function formatTime(timeStr) {
  // timeStr example: "2026-02-19 10:24"
  if (!timeStr) return "—";
  const parts = timeStr.split(" ");
  return parts.length === 2 ? parts[1] : timeStr;
}

async function getWeather(city) {
  try {
    statusText.textContent = "Loading weather...";
    weatherCard.classList.add("hidden");

    // We use forecast API so we can get sunrise/sunset + min/max
    const url = `https://api.weatherapi.com/v1/forecast.json?key=${apiKey}&q=${city}&days=1&aqi=no&alerts=no`;

    const res = await fetch(url);

    if (!res.ok) {
      throw new Error("City not found");
    }

    const data = await res.json();

    // Main location
    cityName.textContent = `${data.location.name}, ${data.location.country}`;
    dateText.textContent = `${data.location.localtime}`;

    // Current
    tempEl.textContent = `${Math.round(data.current.temp_c)}°C`;
    conditionEl.textContent = data.current.condition.text.toUpperCase();
    feelsLikeEl.textContent = `Feels like ${Math.round(data.current.feelslike_c)}°C`;

    humidityEl.textContent = `${data.current.humidity}%`;
    windEl.textContent = `${Math.round(data.current.wind_kph)} km/h`;

    pressureEl.textContent = `${data.current.pressure_mb} mb`;
    visibilityEl.textContent = `${data.current.vis_km} km`;

    uvIndexEl.textContent = `${data.current.uv}`;
    cloudEl.textContent = `${data.current.cloud}%`;

    // Icon
    weatherIcon.src = `https:${data.current.condition.icon}`;

    // Forecast day info
    const day = data.forecast.forecastday[0].day;
    minMaxEl.textContent = `${Math.round(day.mintemp_c)}°C / ${Math.round(day.maxtemp_c)}°C`;

    // Astro
    const astro = data.forecast.forecastday[0].astro;
    sunriseEl.textContent = astro.sunrise;
    sunsetEl.textContent = astro.sunset;

    statusText.textContent = "";
    weatherCard.classList.remove("hidden");

    saveCity(city);

  } catch (error) {
    statusText.textContent = "❌ City not found. Please try again.";
    weatherCard.classList.add("hidden");
  }
}

// Search button
searchBtn.addEventListener("click", () => {
  const city = cityInput.value.trim();

  if (city === "") {
    statusText.textContent = "⚠️ Please enter a city name.";
    return;
  }

  getWeather(city);
});

// Enter key
cityInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    searchBtn.click();
  }
});

// Load last searched city on start
const lastCity = loadCity();
if (lastCity) {
  cityInput.value = lastCity;
  getWeather(lastCity);
}
