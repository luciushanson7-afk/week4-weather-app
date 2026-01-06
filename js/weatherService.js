class WeatherService {
    constructor() {
        this.baseUrl = CONFIG.BASE_URL;
        this.apiKey = CONFIG.API_KEY;
        this.cacheDuration = 10 * 60 * 1000;
    }

    async fetchWeather(endpoint, city) {
        const url = `${this.baseUrl}/${endpoint}?q=${city}&units=metric&appid=${this.apiKey}`;

        const response = await fetch(url);
        if (!response.ok) {
            throw new Error("City not found or API error");
        }
        return response.json();
    }

    async getCurrentWeather(city) {
        return this.fetchWeather("weather", city);
    }

    async getForecast(city) {
        return this.fetchWeather("forecast", city);
    }
}
