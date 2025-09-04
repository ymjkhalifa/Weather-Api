const Apikey = "45fb3436c4eea8084513b968c23ae84a";
async function getWeather(){
    const city = document.getElementById('cityInput').value;
    const result = document.getElementById('weatherResult');
    if(city ===''){
        result.innerHTML ="<h3>Please enter a city name.</h3>";
        return;
    }
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${Apikey}&units=metric`
    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error("Network response was not ok");
            
        }
        const data = await response.json();
        console.log(data);
        
        const weather= `
        <h2>Weather in ${data.name}, ${data.sys.country}</h2> 
        <img src ="https://openweathermap.org/img/wn/${data.weather[0].icon}.png" alt="${data.weather[0].description}">
        <h3>${data.main.temp}  °C</h3>
        <P>${data.weather[0].description}</p>
        `;
        result.innerHTML = weather;
        
    } catch (error) {
        return result.innerHTML = `<h3>City not found. please tyr again.</h3>`;
        
    }
}