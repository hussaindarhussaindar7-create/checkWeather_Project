const apiKey = "YOUR_API_KEY"; // Replace with your own OpenWeatherMap API key. Do not commit a real key.
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

// DOM Elements
const searchBox = document.querySelector(".search input");
const searchBtn = document.querySelector(".search button");
const weather = document.querySelector(".weather");
const error = document.querySelector(".error");
const cityEl = document.querySelector(".city");
const tempEl = document.querySelector(".temp");
const humidityEl = document.querySelector(".humidity");
const windEl = document.querySelector(".wind");
const weatherIcon = document.querySelector(".weather-icon");

// Core function
async function checkWeather(city) {
    if (!city.trim()) {
        error.style.display = "block";
        error.innerText = "Please enter a city name";
        weather.style.display = "none";
        return;
    }

    try {
        const response = await fetch(apiUrl + city + `&appid=${apiKey}`);

        if (!response.ok) {
            throw new Error("City not found");
        }

        const data = await response.json();

        // Update UI
        cityEl.textContent = data.name;
        tempEl.textContent = Math.round(data.main.temp) + "°C";
        humidityEl.textContent = data.main.humidity + "%";
        windEl.textContent = Math.round(data.wind.speed * 3.6) + " km/h";

        // Weather icons
        const condition = data.weather[0].main;

        const iconMap = {
            Clouds: "images/clouds.png",
            Clear: "images/clear.png",
            Rain: "images/rain.png",
            Drizzle: "images/drizzle.png",
            Mist: "images/mist.png",
            Snow: "images/snow.png"
        };

        weatherIcon.src = iconMap[condition] || "images/clear.png";

        weather.style.display = "block";
        error.style.display = "none";

    } catch (err) {
        error.style.display = "block";
        error.innerText = "City not found. Try again.";
        weather.style.display = "none";
    }
}

// Button click
searchBtn.addEventListener("click", () => {
    checkWeather(searchBox.value);
});

// Enter key support
searchBox.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        checkWeather(searchBox.value);
    }
});
