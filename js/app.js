const weatherService = new WeatherService();
const ui = new WeatherUI();

const searchBtn = document.getElementById("searchBtn");
const searchInput = document.getElementById("searchInput");

async function loadWeather(city) {
    try {
        ui.showLoading();

        const weather = await weatherService.getCurrentWeather(city);
        const forecast = await weatherService.getForecast(city);

        ui.displayCurrent(weather);
        ui.displayForecast(forecast);
        Storage.saveFavorite(city);

    } catch (error) {
        ui.showError(error.message);
    }
}

searchBtn.addEventListener("click", () => {
    const city = searchInput.value.trim();
    if (city) loadWeather(city);
});

ui.unitToggle.addEventListener("click", () => {
    ui.toggleUnit();
    const city = searchInput.value.trim();
    if (city) loadWeather(city);
});
