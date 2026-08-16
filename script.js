const startBtn = document.querySelector(".start");
const search = document.querySelector("#inputfield");
const searchIcon = document.querySelector("#searchIcon");
const desc = document.querySelector("#desc");
const temp = document.querySelector("#temp");
const cityName = document.querySelector("#city");
const wind = document.querySelector("#windSpeed");
const humidity = document.querySelector("#humidityper");
const goHome = document.querySelector(".homeBtn");
const icon = document.querySelector("#icon");
const mainBox1 = document.querySelector(".mainBox1");
const mainBox2 = document.querySelector(".mainBox2");
const mainBox3 = document.querySelector(".mainBox3");
const apiUrl = "https://api.openweathermap.org/data/2.5/weather";
const apiKey = "your api key";

startBtn.addEventListener("click", function () {
    mainBox1.classList.add("inactive");
    mainBox2.classList.remove("inactive");
});
function changeIcon(weatherMain) {
    const icons = {
        Clouds: "clouds.png",
        Rain: "rain.png",
        Mist: "mist.png",
        Haze: "haze.png",
        Snow: "snow.png",
        Clear: "clear.png",
        Drizzle: "drizzle.png"
    };

    icon.src = icons[weatherMain] || "clear.png";
}

async function getWeatherData(city) {
    if (city.trim() === "") {
        alert("Please enter a city name");
        return;
    }

    try {
        const finalUrl = `${apiUrl}?q=${encodeURIComponent(city)}&appid=${apiKey}&units=metric`;
        console.log("Requesting:", finalUrl);
        const response = await fetch(finalUrl);
        const weatherData = await response.json();
        console.log(weatherData);

        if (!response.ok) {
            mainBox2.classList.add("inactive");
            mainBox3.classList.remove("inactive");
            return;
        }

        desc.innerText = weatherData.weather[0].description;
        temp.innerText = Math.round(weatherData.main.temp) + "°C";
        cityName.innerText = weatherData.name;
        const windSpeed =  (weatherData.wind.speed * 3.6).toFixed(1);
        wind.innerText = windSpeed + " km/h";
        humidity.innerText = weatherData.main.humidity + "%";
        changeIcon( weatherData.weather[0].main );
    }

    catch (error) {
        console.log(error);
        alert("Unable to get weather data.");
    }
}

searchIcon.addEventListener("click", function () {
    getWeatherData(search.value);
});

search.addEventListener("keypress", function (event) {
    if (event.key === "Enter") {
        getWeatherData(search.value);
    }
});

goHome.addEventListener("click", function () {
    mainBox3.classList.add("inactive");
    mainBox2.classList.add("inactive");
    mainBox1.classList.remove("inactive");

});
