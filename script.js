async function getWeather() {

    const city = document.getElementById("city").value.trim();

    const result = document.getElementById("result");

    const loading = document.getElementById("loading");

    if(city === ""){
        alert("Please enter a city name");
        return;
    }

    result.classList.add("hidden");

    loading.classList.remove("hidden");

    try{

        const apiKey = "a4c9ed80a1fb6c6e525beb06dbb122a8";

        const url =
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

        const response = await fetch(url);

        const data = await response.json();

        loading.classList.add("hidden");

        if(data.cod != 200){
            alert("City not found");
            return;
        }

        document.getElementById("cityName").innerText =
        `${data.name}, ${data.sys.country}`;

        document.getElementById("temp").innerText =
        Math.round(data.main.temp) + "°C";

        document.getElementById("desc").innerText =
        data.weather[0].description;

        document.getElementById("humidity").innerText =
        data.main.humidity + "%";

        document.getElementById("wind").innerText =
        Math.round(data.wind.speed) + " km/h";

        document.getElementById("feelsLike").innerText =
        Math.round(data.main.feels_like) + "°C";

        document.getElementById("visibility").innerText =
        (data.visibility / 1000).toFixed(1) + " km";

        document.getElementById("weatherIcon").src =
        "https://cdn-icons-png.flaticon.com/512/869/869869.png";

        result.classList.remove("hidden");

    }

    catch(error){

        loading.classList.add("hidden");

        alert("Error fetching weather");

        console.log(error);
    }
}