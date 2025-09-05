let apiKey = "1e3e8f230b6064d27976e41163a82b77";

// Check if DOM elements exist when page loads and provide fallback
document.addEventListener('DOMContentLoaded', function() {
    let forecastElement = document.getElementById('future-forecast-box');
    if (forecastElement) {
        // If geolocation fails, try to load forecast with a default city after a delay
        setTimeout(() => {
            if (forecastElement.innerHTML.trim() === '') {
                console.log("Loading default forecast...");
                loadDefaultForecast();
            }
        }, 3000); // Wait 3 seconds for geolocation to complete
    }
});

// Function to display forecast data
function displayForecast(data) {
    const dailyForecasts = {};
    let forecast = document.getElementById('future-forecast-box');
    
    if (!forecast) {
        console.error("Forecast element not found!");
        return;
    }
    
    let forecastbox = "";

    if (!data || !data.list || !Array.isArray(data.list)) {
        console.error("Invalid forecast data structure");
        forecast.innerHTML = "<div style='color: white; text-align: center;'>No forecast data available</div>";
        return;
    }

    // Process forecast data to get one entry per day
    data.list.forEach((item) => {
        if (!item.dt_txt || !item.main || !item.weather) {
            return;
        }
        
        const date = item.dt_txt.split(' ')[0];
        let dayName = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
        let day = new Date(date).getDay();
        
        // Only add if we don't have this date yet
        if (!dailyForecasts[date]) {
            dailyForecasts[date] = {
                day_today: dayName[day],
                temperature: Math.floor(item.main.temp) + "°",
                description: item.weather[0].description,
                weatherImg: item.weather[0].main.toLowerCase()
            };
        }
    });

    // Limit to 3 days and create forecast boxes
    let count = 0;
    for (const date in dailyForecasts) {
        if (count >= 6) break;
        
        let imgSrc = "";

        switch (dailyForecasts[date].weatherImg) {
            case "rain":
                imgSrc = "img/rain.png";
                break;
            case "clear":
            case "clear sky":
                imgSrc = "img/sun.png";
                break;
            case "snow":
                imgSrc = "img/snow.png";
                break;
            case "clouds":
            case "smoke":
                imgSrc = "img/cloud.png";
                break;
            case "mist":
            case "fog":
                imgSrc = "img/mist.png";
                break;
            case "haze":
                imgSrc = "img/haze.png";
                break;
            case "thunderstorm":
                imgSrc = "img/thunderstorm.png";
                break;
            default:
                imgSrc = "img/sun.png";
        }

        forecastbox += `
        <div class="weather-forecast-box">
            <div class="day-weather">
                <span>${dailyForecasts[date].day_today}</span>
            </div>
            <div class="weather-icon-forecast">
                <img src="${imgSrc}" alt="Weather icon" />
            </div>
            <div class="temp-weather">
                <span>${dailyForecasts[date].temperature}</span>
            </div>
            <div class="weather-main-forecast">${dailyForecasts[date].description}</div>
        </div>`;
        count++;
    }

    if (forecast) {
        forecast.innerHTML = forecastbox;
    }
}

navigator.geolocation.getCurrentPosition(async function (position) {
    try {
        var lat = position.coords.latitude;
        var lon = position.coords.longitude;
        
        //longitude and  latitude are used to get city name
        var map = await fetch(`https://api.openweathermap.org/geo/1.0/reverse?lat=${lat}&lon=${lon}&limit=5&appid=${apiKey}`)
        var userdata = await map.json();
        
        let loc = userdata[0].name;
        let url = `https://api.openweathermap.org/data/2.5/forecast?&units=metric&`;
        let respond = await fetch(url + `q=${loc}&` + `appid=${apiKey}`);
        let data = await respond.json();
        
        // display current weather info
        let cityMain = document.getElementById("city-name");
        let countryMain = document.getElementById("country-name");
        let cityTemp = document.getElementById("metric");
        let weatherMain = document.querySelectorAll("#weather-main");
        let mainHumidity = document.getElementById("humidity");
        let mainFeel = document.getElementById("feels-like");
        let weatherImg = document.querySelector(".weather-icon");
        let weatherImgs = document.querySelector(".weather-icons");
        let tempMinWeather = document.getElementById("temp-min-today");
        let tempMaxWeather = document.getElementById("temp-max-today");

        cityMain.innerHTML = data.city.name;
        countryMain.innerHTML = data.city.country;
        cityTemp.innerHTML = Math.floor(data.list[0].main.temp) + "°";
        weatherMain[0].innerHTML = data.list[0].weather[0].description;
        weatherMain[1].innerHTML = data.list[0].weather[0].description;
        mainHumidity.innerHTML = Math.floor(data.list[0].main.humidity);
        mainFeel.innerHTML = Math.floor(data.list[0].main.feels_like);
        tempMinWeather.innerHTML = Math.floor(data.list[0].main.temp_min) + "°";
        tempMaxWeather.innerHTML = Math.floor(data.list[0].main.temp_max) + "°";

        let weatherCondition = data.list[0].weather[0].main.toLowerCase();

        if (weatherCondition === "rain") {
            weatherImg.src = "img/rain.png";
            weatherImgs.src = "img/rain.png";
        } else if (weatherCondition === "clear" || weatherCondition === "clear sky") {
            weatherImg.src = "img/sun.png";
            weatherImgs.src = "img/sun.png";
        } else if (weatherCondition === "snow") {
            weatherImg.src = "img/snow.png";
            weatherImgs.src = "img/snow.png";
        } else if (weatherCondition === "clouds" || weatherCondition === "smoke") {
            weatherImg.src = "img/cloud.png";
            weatherImgs.src = "img/cloud.png";
        } else if (weatherCondition === "mist" || weatherCondition === "Fog") {
            weatherImg.src = "img/mist.png";
            weatherImgs.src = "img/mist.png";
        } else if (weatherCondition === "haze") {
            weatherImg.src = "img/haze.png";
            weatherImgs.src = "img/haze.png";
        } else if (weatherCondition === "thunderstorm") {
            weatherImg.src = "img/thunderstorm.png";
            weatherImgs.src = "img/thunderstorm.png";
        }

        // Display forecast data from the current API response
        displayForecast(data);
    } catch (error) {
        console.error("An error occurred:", error);
    }
},
(error) => {
    // Handle location retrieval error: load a sensible default city so UI isn't blank
    const fallbackCity = "Alexandria";
    (async function(){
        try {
            let url = `https://api.openweathermap.org/data/2.5/forecast?&units=metric&`;
            let respond = await fetch(url + `q=${fallbackCity}&` + `appid=${apiKey}`);
            let data = await respond.json();

            // display current weather info
            let cityMain = document.getElementById("city-name");
            let countryMain = document.getElementById("country-name");
            let cityTemp = document.getElementById("metric");
            let weatherMain = document.querySelectorAll("#weather-main");
            let mainHumidity = document.getElementById("humidity");
            let mainFeel = document.getElementById("feels-like");
            let weatherImg = document.querySelector(".weather-icon");
            let weatherImgs = document.querySelector(".weather-icons");
            let tempMinWeather = document.getElementById("temp-min-today");
            let tempMaxWeather = document.getElementById("temp-max-today");

            cityMain.innerHTML = data.city.name;
            if (countryMain) countryMain.innerHTML = data.city.country || "";
            cityTemp.innerHTML = Math.floor(data.list[0].main.temp) + "°";
            weatherMain[0].innerHTML = data.list[0].weather[0].description;
            weatherMain[1].innerHTML = data.list[0].weather[0].description;
            mainHumidity.innerHTML = Math.floor(data.list[0].main.humidity);
            mainFeel.innerHTML = Math.floor(data.list[0].main.feels_like);
            tempMinWeather.innerHTML = Math.floor(data.list[0].main.temp_min) + "°";
            tempMaxWeather.innerHTML = Math.floor(data.list[0].main.temp_max) + "°";

            let weatherCondition = data.list[0].weather[0].main.toLowerCase();

            if (weatherCondition === "rain") {
                weatherImg.src = "img/rain.png";
                weatherImgs.src = "img/rain.png";
            } else if (weatherCondition === "clear" || weatherCondition === "clear sky") {
                weatherImg.src = "img/sun.png";
                weatherImgs.src = "img/sun.png";
            } else if (weatherCondition === "snow") {
                weatherImg.src = "img/snow.png";
                weatherImgs.src = "img/snow.png";
            } else if (weatherCondition === "clouds" || weatherCondition === "smoke") {
                weatherImg.src = "img/cloud.png";
                weatherImgs.src = "img/cloud.png";
            } else if (weatherCondition === "mist" || weatherCondition === "fog") {
                weatherImg.src = "img/mist.png";
                weatherImgs.src = "img/mist.png";
            } else if (weatherCondition === "haze") {
                weatherImg.src = "img/haze.png";
                weatherImgs.src = "img/haze.png";
            } else if (weatherCondition === "thunderstorm") {
                weatherImg.src = "img/thunderstorm.png";
                weatherImgs.src = "img/thunderstorm.png";
            }

            // Display forecast data from the current API response
            displayForecast(data);
        } catch (e) {
            console.error(e);
        }
    })();
  });

// Fallback function to load forecast with default city
async function loadDefaultForecast() {
    try {
        let url = `https://api.openweathermap.org/data/2.5/forecast?&units=metric&q=Cairo&appid=${apiKey}`;
        let response = await fetch(url);
        let data = await response.json();
        displayForecast(data);
    } catch (error) {
        console.error("Error loading default forecast:", error);
    }
}