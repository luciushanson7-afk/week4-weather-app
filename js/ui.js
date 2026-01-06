class WeatherUI {
    constructor() {
        this.currentWeatherEl = document.getElementById("currentWeather");
        this.forecastEl = document.getElementById("forecast");
        this.unitToggle = document.getElementById("unitToggle");
        this.unit = "celsius";
    }

    convertTemp(temp) {
        return this.unit === "celsius"
            ? Math.round(temp)
            : Math.round((temp * 9) / 5 + 32);
    }

    displayCurrent(weather) {
        this.currentWeatherEl.innerHTML = `
            <div class="weather-card">
                <h2>${weather.name}, ${weather.sys.country}</h2>
                <p class="temp">${this.convertTemp(weather.main.temp)}°</p>
                <p>${weather.weather[0].description}</p>
                <p>Humidity: ${weather.main.humidity}%</p>
                <p>Wind: ${weather.wind.speed} m/s</p>
            </div>
        `;
    }

    displayForecast(data) {
        const days = {};
        data.list.forEach(item => {
            const date = new Date(item.dt * 1000).toDateString();
            if (!days[date]) days[date] = item;
        });

        let html = `<div class="forecast">`;
        Object.values(days).slice(0, 5).forEach(day => {
            html += `
                <div class="forecast-day">
                    <p>${new Date(day.dt * 1000).toLocaleDateString("en-US", { weekday: "short" })}</p>
                    <p>${this.convertTemp(day.main.temp)}°</p>
                    <p>${day.weather[0].main}</p>
                </div>
            `;
        });
        html += `</div>`;
        this.forecastEl.innerHTML = html;
    }

    showLoading() {
        this.currentWeatherEl.innerHTML = "<p>Loading...</p>";
        this.forecastEl.innerHTML = "";
    }

    showError(msg) {
        this.currentWeatherEl.innerHTML = `<p class="error">${msg}</p>`;
    }

    toggleUnit() {
        this.unit = this.unit === "celsius" ? "fahrenheit" : "celsius";
        this.unitToggle.textContent =
            this.unit === "celsius" ? "Switch to °F" : "Switch to °C";
    }
}
