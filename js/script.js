// ==========================================
// WEATHER DASHBOARD
// Part 1
// ==========================================

// ---------- DOM ELEMENTS ----------

const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");

const weatherCard = document.getElementById("weatherCard");

const cityName = document.getElementById("cityName");
const temperature = document.getElementById("temperature");
const weatherDescription = document.getElementById("weatherDescription");
const feelsLike = document.getElementById("feelsLike");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const pressure = document.getElementById("pressure");
const weatherIcon = document.getElementById("weatherIcon");

const loading = document.getElementById("loading");

const errorBox = document.getElementById("errorBox");
const errorMessage = document.getElementById("errorMessage");

// ---------- API KEY ----------

//const API_KEY = "YOUR_API_KEY";

// ---------- FETCH WEATHER ----------

async function fetchWeather(city){

    if(city.trim()===""){

        showError("Please enter a city name.");

        return;

    }

    hideError();

    showLoading();

    weatherCard.classList.add("hidden");

    try{

        const url =
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;

        const response = await fetch(url);

        if(!response.ok){

            throw new Error("City not found.");

        }

        const data = await response.json();

        displayWeather(data);

    }

    catch(error){

        showError(error.message);

    }

    finally{

        hideLoading();

    }

}

// ---------- DISPLAY WEATHER ----------

function displayWeather(data){

    cityName.textContent =
        `${data.name}, ${data.sys.country}`;

    temperature.textContent =
        `${Math.round(data.main.temp)}°C`;

    weatherDescription.textContent =
        capitalize(data.weather[0].description);

        changeBackground(data.weather[0].main);

    feelsLike.textContent =
        `${Math.round(data.main.feels_like)}°C`;

    humidity.textContent =
        `${data.main.humidity}%`;

    wind.textContent =
        `${data.wind.speed} km/h`;

    pressure.textContent =
        `${data.main.pressure} hPa`;

    const icon =
        data.weather[0].icon;

    weatherIcon.src =
        `https://openweathermap.org/img/wn/${icon}@2x.png`;

    weatherIcon.alt =
        data.weather[0].description;

    weatherCard.classList.remove("hidden");

}

// ---------- CAPITALIZE ----------

function capitalize(text){

    return text
    .split(" ")
    .map(word =>
        word.charAt(0).toUpperCase() +
        word.slice(1)
    )
    .join(" ");

}
// ==========================================
// WEATHER DASHBOARD
// Part 2
// ==========================================

// ---------- LOADING ----------

function showLoading() {

    loading.classList.remove("hidden");

}

function hideLoading() {

    loading.classList.add("hidden");

}

// ---------- ERROR ----------

function showError(message) {

    errorMessage.textContent = message;

    errorBox.classList.remove("hidden");

}

function hideError() {

    errorBox.classList.add("hidden");

}

// ---------- EVENT LISTENERS ----------

searchBtn.addEventListener("click", () => {

    const city = cityInput.value.trim();

    fetchWeather(city);

});

// Search when Enter key is pressed

cityInput.addEventListener("keypress", (event) => {

    if (event.key === "Enter") {

        fetchWeather(cityInput.value.trim());

    }

});

// ---------- DEFAULT WEATHER ----------

// Change this to your preferred city

fetchWeather("New Delhi");

// ---------- OPTIONAL: CLEAR INPUT AFTER SEARCH ----------

cityInput.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {

        cityInput.value = "";

    }

});

// ---------- OPTIONAL: AUTO FOCUS ----------

window.onload = () => {

    cityInput.focus();

};

// ---------- CHANGE BACKGROUND BASED ON WEATHER ----------

function changeBackground(weatherMain) {

    weatherMain = weatherMain.toLowerCase();

    if (weatherMain.includes("clear")) {

        document.body.style.background =
            "linear-gradient(135deg,#74ebd5,#9face6)";

    }

    else if (weatherMain.includes("cloud")) {

        document.body.style.background =
            "linear-gradient(135deg,#bdc3c7,#2c3e50)";

    }

    else if (weatherMain.includes("rain")) {

        document.body.style.background =
            "linear-gradient(135deg,#4b79a1,#283e51)";

    }

    else if (weatherMain.includes("snow")) {

        document.body.style.background =
            "linear-gradient(135deg,#E6DADA,#274046)";

    }

    else if (weatherMain.includes("thunder")) {

        document.body.style.background =
            "linear-gradient(135deg,#232526,#414345)";

    }

    else {

        document.body.style.background =
            "linear-gradient(135deg,#74ebd5,#9face6)";

    }

}