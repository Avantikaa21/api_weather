// WeatherApp Constructor
function WeatherApp() {

  // API Key
  this.apiKey = "YOUR_API_KEY";

  // DOM Elements
  this.searchBtn = document.getElementById("searchBtn");
  this.cityInput = document.getElementById("cityInput");
  this.weatherContainer = document.getElementById("weatherContainer");
  this.forecastContainer = document.getElementById("forecastContainer");
}


// Initialize App
WeatherApp.prototype.init = function () {

  this.showWelcome();

  // Event Listener
  this.searchBtn.addEventListener(
    "click",
    this.handleSearch.bind(this)
  );
};


// Welcome Message
WeatherApp.prototype.showWelcome = function () {

  this.weatherContainer.innerHTML =
    "<h2>Search for a city to see the weather</h2>";

  this.forecastContainer.innerHTML = "";
};


// Handle Search
WeatherApp.prototype.handleSearch = function () {

  const city = this.cityInput.value.trim();

  if (!city) return;

  this.getWeather(city);
};


// Get Weather + Forecast
WeatherApp.prototype.getWeather = async function (city) {

  try {

    this.showLoading();

    const weatherURL =
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${this.apiKey}&units=metric`;

    const forecastURL =
      `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${this.apiKey}&units=metric`;

    // Fetch both APIs simultaneously
    const [weatherResponse, forecastResponse] = await Promise.all([
      fetch(weatherURL),
      fetch(forecastURL)
    ]);

    const weatherData = await weatherResponse.json();
    const forecastData = await forecastResponse.json();

    if (weatherData.cod !== 200) {
      throw new Error("City not found");
    }

    // Display current weather
    this.displayWeather(weatherData);

    // Process forecast
    const processedForecast =
      this.processForecastData(forecastData.list);

    // Display forecast
    this.displayForecast(processedForecast);

  } catch (error) {

    this.showError(error.message);
  }
};


// Display Current Weather
WeatherApp.prototype.displayWeather = function (data) {

  const html = `
    <div class="weather-card">
      <h2>${data.name}</h2>
      <img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png">
      <h3>${data.main.temp}°C</h3>
      <p>${data.weather[0].description}</p>
      <p>Humidity: ${data.main.humidity}%</p>
      <p>Wind: ${data.wind.speed} m/s</p>
    </div>
  `;

  this.weatherContainer.innerHTML = html;
};


// Process Forecast Data (40 → 5)
WeatherApp.prototype.processForecastData = function (list) {

  const dailyForecast = list.filter(item =>
    item.dt_txt.includes("12:00:00")
  );

  return dailyForecast.slice(0, 5);
};


// Display Forecast Cards
WeatherApp.prototype.displayForecast = function (forecast) {

  this.forecastContainer.innerHTML = "";

  forecast.forEach(day => {

    const date = new Date(day.dt_txt);

    const dayName = date.toLocaleDateString("en-US", {
      weekday: "short"
    });

    const card = `
      <div class="forecast-card">
        <h4>${dayName}</h4>
        <img src="https://openweathermap.org/img/wn/${day.weather[0].icon}.png">
        <p>${day.main.temp}°C</p>
        <p>${day.weather[0].description}</p>
      </div>
    `;

    this.forecastContainer.innerHTML += card;
  });
};


// Loading State
WeatherApp.prototype.showLoading = function () {

  this.weatherContainer.innerHTML =
    "<p>Loading weather data...</p>";

  this.forecastContainer.innerHTML = "";
};


// Error Message
WeatherApp.prototype.showError = function (message) {

  this.weatherContainer.innerHTML =
    `<p style="color:red">${message}</p>`;

  this.forecastContainer.innerHTML = "";
};


// Create App Instance
const app = new WeatherApp();
app.init();