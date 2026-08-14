// Assumed local JSON data
const weatherData = {
    "delhi": {
        temperature: 32,
        humidity: 45,
        wind: 12
    },

    "meerut": {
        temperature: 30,
        humidity: 50,
        wind: 10
    },

    "mumbai": {
        temperature: 28,
        humidity: 75,
        wind: 18
    },

    "lucknow": {
        temperature: 31,
        humidity: 55,
        wind: 9
    },

    "patna": {
        temperature: 29,
        humidity: 60,
        wind: 11
    }
};


// Simulate an API request
async function getWeather(city) {

    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 500));

    const data = weatherData[city.toLowerCase()];

    if (!data) {
        throw new Error("City not found!");
    }

    return data;
}


// Search weather
async function searchWeather() {

    const cityInput = document.getElementById("cityInput");
    const city = cityInput.value.trim();

    const error = document.getElementById("error");

    if (city === "") {
        error.textContent = "Please enter a city name.";
        return;
    }

    try {

        error.textContent = "Loading...";

        const data = await getWeather(city);

        document.getElementById("city").textContent =
            city.charAt(0).toUpperCase() + city.slice(1);

        document.getElementById("temperature").textContent =
            data.temperature + " °C";

        document.getElementById("humidity").textContent =
            data.humidity + " %";

        document.getElementById("wind").textContent =
            data.wind + " km/h";

        error.textContent = "";

    } catch (error) {

        document.getElementById("error").textContent =
            error.message;

    }
}