
const apiKey = "8b4fa8e6738632708859b73b4496e9ba";


async function getWeather() {
  const city = document.getElementById("cityInput").value;
  if (!city) return alert("Please enter a city name");
  fetchWeather(`q=${city}`);
}


function getLocationWeather() {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = pos.coords.latitude;
        const lon = pos.coords.longitude;
        fetchWeather(`lat=${lat}&lon=${lon}`);
      },
      () => alert("Location access denied.")
    );
  } else {
    alert("Geolocation not supported by this browser.");
  }
}


async function fetchWeather(query) {
  
  const url = `https://api.openweathermap.org/data/2.5/weather?${query}&appid=${apiKey}&units=metric`;
  const response = await fetch(url);
  if (!response.ok) {
    document.getElementById("weather").innerHTML = "<p>City not found!</p>";
    return;
  }
  const data = await response.json();
  showWeather(data);

 
  const forecastUrl = `https://api.openweathermap.org/data/2.5/forecast?${query}&appid=${apiKey}&units=metric`;
  const forecastResponse = await fetch(forecastUrl);
  const forecastData = await forecastResponse.json();
  showForecast(forecastData);
}


function showWeather(data) {
  const weatherDiv = document.getElementById("weather");

  const sunrise = new Date(data.sys.sunrise * 1000).toLocaleTimeString();
  const sunset = new Date(data.sys.sunset * 1000).toLocaleTimeString();

  weatherDiv.innerHTML = `
    <h3>${data.name}, ${data.sys.country}</h3>
    <img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png" />
    <p><b>${data.main.temp}°C</b> - ${data.weather[0].description}</p>

    <div class="details">
      <div class="card"> Feels Like: ${data.main.feels_like}°C</div>
      <div class="card">Humidity: ${data.main.humidity}%</div>
      <div class="card"> Wind: ${data.wind.speed} m/s</div>
      <div class="card"> Sunrise: ${sunrise}</div>
      <div class="card"> Sunset: ${sunset}</div>
    </div>
  `;

  
  setBackground(data.weather[0].main.toLowerCase());
}


function showForecast(data) {
  const forecastDiv = document.getElementById("forecast");
  forecastDiv.innerHTML = "<h3>5-Day Forecast</h3>";

  const dailyData = data.list.filter(item => item.dt_txt.includes("12:00:00"));

  const cards = dailyData.map(item => {
    const date = new Date(item.dt * 1000).toLocaleDateString(undefined, {
      weekday: "short", month: "short", day: "numeric"
    });
    return `
      <div class="forecast-card">
        <h4>${date}</h4>
        <img src="https://openweathermap.org/img/wn/${item.weather[0].icon}.png" />
        <p>${item.main.temp}°C</p>
        <p>${item.weather[0].description}</p>
      </div>
    `;
  }).join("");

  forecastDiv.innerHTML += `<div class="forecast-cards">${cards}</div>`;
}


function setBackground(weather) {
  let body = document.body;
  if (weather.includes("clear")) {
    body.style.background = "linear-gradient(to bottom, #fddb92, #d1fdff)";
  } else if (weather.includes("cloud")) {
    body.style.background = "linear-gradient(to bottom, #757f9a, #d7dde8)";
  } else if (weather.includes("rain")) {
    body.style.background = "linear-gradient(to bottom, #4facfe, #00f2fe)";
  } else if (weather.includes("snow")) {
    body.style.background = "linear-gradient(to bottom, #e0eafc, #cfdef3)";
  } else {
    body.style.background = "linear-gradient(to bottom, #89f7fe, #66a6ff)";
  }
}
