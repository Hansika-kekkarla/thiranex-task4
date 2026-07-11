const API_KEY = "YOUR_API_KEY";

const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const weatherCard = document.getElementById("weatherCard");

async function getWeather(city){

weatherCard.innerHTML="<p>Loading...</p>";

try{

const response = await fetch(

`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`

);

if(!response.ok){

throw new Error("City not found");

}

const data = await response.json();

displayWeather(data);

}catch(error){

weatherCard.innerHTML=`

<p class="error">

${error.message}

</p>

`;

}

}

function displayWeather(data){

const {

name,

main,

wind,

weather

}=data;

weatherCard.innerHTML=`

<h2>${name}</h2>

<img
src="https://openweathermap.org/img/wn/${weather[0].icon}@2x.png"
alt="${weather[0].description}">

<p><strong>Condition:</strong> ${weather[0].main}</p>

<p><strong>Temperature:</strong> ${main.temp} °C</p>

<p><strong>Humidity:</strong> ${main.humidity}%</p>

<p><strong>Wind Speed:</strong> ${wind.speed} m/s</p>

`;

}

searchBtn.addEventListener("click",()=>{

const city=cityInput.value.trim();

if(city){

getWeather(city);

}

});

cityInput.addEventListener("keypress",e=>{

if(e.key==="Enter"){

searchBtn.click();

}

});