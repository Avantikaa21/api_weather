const apiKey = "45f881b84a0cc4569475494fb80e695b";

async function getWeather(city){

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  try{

    const response = await axios.get(url);

    const data = response.data;

    document.getElementById("city").innerText = data.name;
    document.getElementById("temp").innerText = data.main.temp + " °C";
    document.getElementById("desc").innerText = data.weather[0].description;

  }

  catch(error){

    alert("City not found!");

  }

}

const searchBtn = document.getElementById("searchBtn");

searchBtn.addEventListener("click", function(){

  const city = document.getElementById("cityInput").value;

  if(city.trim() === ""){
      alert("Please enter a city name");
      return;
  }

  getWeather(city);

});

const cityInput = document.getElementById("cityInput");

cityInput.addEventListener("keypress", function(event){

  if(event.key === "Enter"){

    const city = cityInput.value;

    getWeather(city);

  }

});