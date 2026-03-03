const apiKey = "7d5e74e7b112e34001dc87b79a2fc7c3";
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

const searchInput = document.querySelector(".search input");
const searchBtn = document.getElementById("searchBtn");
const weatherIcon = document.querySelector(".weather-icon");

let lastCity = null;

async function checkWeather(city) {
    const response = await fetch(apiUrl + city + `&appid=${apiKey}`);

    if (response.status == 404) {
        document.querySelector(".error").style.display = "block";
        document.querySelector(".weather").style.display = "none";
    } else {
        const data = await response.json();

        lastCity = data.name;

        document.querySelector(".city").innerHTML = data.name;
        document.querySelector(".temp").innerHTML = Math.round(data.main.temp) + "°C";
        document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
        document.querySelector(".wind").innerHTML = data.wind.speed + " km/h";

        
        let w = data.weather[0].main;
        if (w === "Clouds") weatherIcon.src = "img/clouds.png";
        else if (w === "Clear") weatherIcon.src = "img/clear.png";
        else if (w === "Rain") weatherIcon.src = "img/rain.png";
        else if (w === "Drizzle") weatherIcon.src = "img/drizzle.png";
        else if (w === "Mist") weatherIcon.src = "img/mist.png";

        document.querySelector(".weather").style.display = "block";
        document.querySelector(".error").style.display = "none";
    }
}


searchBtn.addEventListener("click", () => {
    if (searchInput.value !== "") checkWeather(searchInput.value);
});


searchInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && searchInput.value !== "") {
        checkWeather(searchInput.value);
    }
})


document.getElementById("backBtn").addEventListener("click", () => {
    if (lastCity) checkWeather(lastCity);
});


document.getElementById("refreshBtn").addEventListener("click", () => {
    location.reload();
});


checkWeather("New York");
