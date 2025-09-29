const apiKey = "f0679913e5bf21ccfca0f1beb617bd03";
const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");
const weatherContainer = document.getElementById("weatherContainer");

// Event Listener
searchBtn.addEventListener("click", () => {
  const city = cityInput.value.trim();
  if(city) {
    getWeather(city);
  } else {
    alert("Please enter a city name!");
  }
});

// Fetch weather data
async function getWeather(city) {
  weatherContainer.innerHTML = "<p>Loading...</p>"; // Loading indicator
  try {
    const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`);
    if(!response.ok) throw new Error("City not found");
    const data = await response.json();
    displayWeather(data);
  } catch(error) {
    weatherContainer.innerHTML = `<p style="color:red;">Error: ${error.message}</p>`;
  }
}

// Display weather card
function displayWeather(data) {
  weatherContainer.innerHTML = `
    <div class="weather-card">
      <h3>${data.name}, ${data.sys.country}</h3>
      <p><strong>Temperature:</strong> ${data.main.temp}°C</p>
      <p><strong>Weather:</strong> ${data.weather[0].main}</p>
      <p><strong>Humidity:</strong> ${data.main.humidity}%</p>
      <p><strong>Wind:</strong> ${data.wind.speed} m/s</p>
    </div>
  `;
}
