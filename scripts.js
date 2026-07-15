// ==============================
// Weather App - Part 1
// ==============================

const apiKey = "ba08a12fa67ecedb6387c51d571822b6";

const cityInput = document.getElementById("city");
const searchBtn = document.getElementById("searchBtn");
const locationBtn = document.getElementById("locationBtn");
const weatherResult = document.getElementById("weatherResult");
const themeBtn = document.getElementById("themeBtn");
// Search Button
searchBtn.addEventListener("click", () => {

    const city = cityInput.value.trim();

    if(city === ""){
        alert("Please enter a city name");
        return;
    }

    getWeatherByCity(city);

});

// Enter Key Support
cityInput.addEventListener("keypress",(e)=>{

    if(e.key==="Enter"){
        searchBtn.click();
    }

});

// Current Location
locationBtn.addEventListener("click",()=>{

    if(navigator.geolocation){

        navigator.geolocation.getCurrentPosition(

            (position)=>{

                const lat = position.coords.latitude;
                const lon = position.coords.longitude;

                getWeatherByLocation(lat,lon);

            },

            ()=>{

                alert("Location Permission Denied");

            }

        );

    }

});

// ===============================
// Weather By City
// ===============================

async function getWeatherByCity(city){

    const url=`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    fetchWeather(url);

}

// ===============================
// Weather By Location
// ===============================

async function getWeatherByLocation(lat,lon){

    const url=`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`;

    fetchWeather(url);

}

// ===============================
// Fetch Weather
// ===============================

async function fetchWeather(url){

   weatherResult.innerHTML=`
<div class="loader"></div>
<p>Loading Weather...</p>
`;

    try{

        const response=await fetch(url);

        const data=await response.json();

        if(data.cod!=200){

            weatherResult.innerHTML="<h3>City Not Found</h3>";

            return;

        }

        displayWeather(data);

    }

    catch(error){

        weatherResult.innerHTML="<h3>Something Went Wrong</h3>";

        console.log(error);

    }

}

// ===============================
// Display Weather
// ===============================

function displayWeather(data) {
getForecast(data.coord.lat, data.coord.lon);
    const icon=data.weather[0].icon;

    const sunrise=new Date(data.sys.sunrise*1000).toLocaleTimeString();

    const sunset=new Date(data.sys.sunset*1000).toLocaleTimeString();

    weatherResult.innerHTML=`

        <img src="https://openweathermap.org/img/wn/${icon}@4x.png">

        <h2>${data.name}</h2>

        <h1>${Math.round(data.main.temp)}°C</h1>

        <h3>${data.weather[0].main}</h3>

        <div class="info">

        <p>🌡 Feels Like : ${Math.round(data.main.feels_like)}°C</p>

        <p>💧 Humidity : ${data.main.humidity}%</p>

        <p>🌬 Wind Speed : ${data.wind.speed} m/s</p>

        <p>🔽 Pressure : ${data.main.pressure} hPa</p>

        <p>👁 Visibility : ${data.visibility/1000} km</p>

        <p>🌅 Sunrise : ${sunrise}</p>

        <p>🌇 Sunset : ${sunset}</p>

        </div>

    `;
    changeBackground(data.weather[0].main);
 document.title=`${data.name} - ${Math.round(data.main.temp)}°C`;   

}


// ===========================
// 5 Day Forecast
// ===========================

async function getForecast(lat, lon) {

    const url = `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`;

    const response = await fetch(url);

    const data = await response.json();

    showForecast(data);

}

function showForecast(data) {

    const forecast = document.getElementById("forecast");

    forecast.innerHTML = "<h2 class='forecast-title'>5 Day Forecast</h2>";

    let html = "<div class='forecast-container'>";

    for (let i = 0; i < data.list.length; i += 8) {

        const item = data.list[i];

        const date = new Date(item.dt_txt);

        const day = date.toLocaleDateString("en-US", {
            weekday: "short"
        });

        html += `
        <div class="forecast-card">

            <h3>${day}</h3>

            <img src="https://openweathermap.org/img/wn/${item.weather[0].icon}@2x.png">

            <p>${Math.round(item.main.temp)}°C</p>

        </div>
        `;

    }

    html += "</div>";

    forecast.innerHTML += html;

}
function changeBackground(weather){

    const body = document.body;

    switch(weather){

        case "Clear":

            body.style.background="linear-gradient(135deg,#f6d365,#fda085)";
            break;

        case "Clouds":

            body.style.background="linear-gradient(135deg,#bdc3c7,#2c3e50)";
            break;

        case "Rain":

            body.style.background="linear-gradient(135deg,#4b79a1,#283e51)";
            break;

        case "Snow":

            body.style.background="linear-gradient(135deg,#e6dada,#274046)";
            break;

        default:

            body.style.background="linear-gradient(135deg,#4facfe,#00f2fe)";

    }

}
// ===============================
// Dark Mode
// ===============================

themeBtn.addEventListener("click",()=>{

    document.body.classList.toggle("dark-mode");

    if(document.body.classList.contains("dark-mode")){

        themeBtn.innerHTML="☀ Light Mode";

    }

    else{

        themeBtn.innerHTML="🌙 Dark Mode";

    }

});