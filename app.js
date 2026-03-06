const apiKey = "39e8b3510f18095aaba53edaf2663c73";

const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");
const result = document.getElementById("result");
const loading = document.getElementById("loading");

searchBtn.addEventListener("click", getWeather);

async function getWeather() {
  const city = cityInput.value.trim();

  // Input validation
  if (city === "") {
    result.innerHTML = "Please enter a city name.";
    return;
  }

  try {
    loading.style.display = "block";

    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
    );

    if (!response.ok) {
      throw new Error("City not found");
    }

    const data = await response.json();

    const temp = data.main.temp;
    const desc = data.weather[0].description;

    result.innerHTML = `
      <h3>${data.name}</h3>
      <p>Temperature: ${temp}°C</p>
      <p>Weather: ${desc}</p>
    `;
  } catch (error) {
    result.innerHTML = "Error: Invalid city name.";
  } finally {
    loading.style.display = "none";
  }
}