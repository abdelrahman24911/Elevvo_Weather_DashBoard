let apiKey = "1e3e8f230b6064d27976e41163a82b77";
let searchinput = document.querySelector(`.searchinput`);

// Debug: Check if elements are found
console.log("Search input found:", searchinput);
console.log("Search icon found:", document.querySelector('.search-icon'));

async function search(city, state = "", country = ""){
    console.log("Searching for:", city, state, country);
    
    // Build the query string
    let query = city;
    if (state) query += `,${state}`;
    if (country) query += `,${country}`;
    
    try {
        let url = await fetch(`https://api.openweathermap.org/data/2.5/weather?units=metric&q=${query}&appid=${apiKey}`);

        if(url.ok){
            let data = await url.json();
            console.log("Weather data:", data);
            
            let box = document.querySelector(".return");
            let message = document.querySelector(".message");
            let errormessage = document.querySelector(".error-message");
            
            console.log("Elements found:", { box, message, errormessage });
            
            box.style.display = "block";
            message.style.display = "none";
            errormessage.style.display = "none";

            let weatherImg = document.querySelector(".weather-img");
            document.querySelector(".city-name").innerHTML = data.name;
            document.querySelector(".weather-temp").innerHTML = Math.floor(data.main.temp) + '°';
            document.querySelector(".wind").innerHTML = Math.floor(data.wind.speed) + " m/s";
            document.querySelector(".pressure").innerHTML = Math.floor(data.main.pressure) + " hPa";
            document.querySelector('.humidity').innerHTML = Math.floor(data.main.humidity)+ "%";
            document.querySelector(".sunrise").innerHTML =  new Date(data.sys.sunrise * 1000).toLocaleTimeString([], {hour:"2-digit", minute:"2-digit"});
            document.querySelector(".sunset").innerHTML =  new Date(data.sys.sunset * 1000).toLocaleTimeString([], {hour:"2-digit", minute:"2-digit"});

            // Enhanced weather icon mapping
            const weatherIconMap = {
                "Rain": "img/rain.png",
                "Drizzle": "img/rain.png",
                "Clear": "img/sun.png",
                "Clear Sky": "img/sun.png",
                "Snow": "img/snow.png",
                "Clouds": "img/cloud.png",
                "Smoke": "img/cloud.png",
                "Mist": "img/mist.png",
                "Fog": "img/mist.png",
                "Haze": "img/haze.png",
                "Thunderstorm": "img/thunderstorm.png",
                "Wind": "img/wind.png"
            };

            // Get weather icon based on weather condition
            const weatherCondition = data.weather[0].main;
            weatherImg.src = weatherIconMap[weatherCondition] || "img/cloud.png"; // Default to cloud if condition not found
            weatherImg.alt = `${weatherCondition} weather icon`;
        } else {
            console.log("API request failed:", url.status);
            let box = document.querySelector(".return");
            let message = document.querySelector(".message");
            let errormessage = document.querySelector(".error-message");
            
            box.style.display = "none";
            message.style.display = "none";
            errormessage.style.display = "block";
        }
    } catch (error) {
        console.error("Error in search function:", error);
        let box = document.querySelector(".return");
        let message = document.querySelector(".message");
        let errormessage = document.querySelector(".error-message");
        
        box.style.display = "none";
        message.style.display = "none";
        errormessage.style.display = "block";
    }
}

// Handle search input
searchinput.addEventListener('keydown', function(event) {
    if (event.key === "Enter") {
        let searchValue = searchinput.value.trim();
        if (searchValue) {
            search(searchValue);
            console.log("Searching for:", searchValue);
        }
    }
});

// Also handle click on search icon
document.querySelector('.search-icon').addEventListener('click', function() {
    let searchValue = searchinput.value.trim();
    if (searchValue) {
        search(searchValue);
        console.log("Searching for:", searchValue);
    }
});

// Initialize the page - hide the return section initially
document.addEventListener('DOMContentLoaded', function() {
    console.log("Search page loaded");
    
    // Check if all required elements exist
    let returnSection = document.querySelector(".return");
    let messageSection = document.querySelector(".message");
    let errorSection = document.querySelector(".error-message");
    let searchInput = document.querySelector(".searchinput");
    
    console.log("Elements found:", { returnSection, messageSection, errorSection, searchInput });
    
    // Initialize display states
    if (returnSection) returnSection.style.display = "none";
    if (messageSection) messageSection.style.display = "block";
    if (errorSection) errorSection.style.display = "none";
    
    // Focus on search input for better UX
    if (searchInput) {
        searchInput.focus();
    }
});