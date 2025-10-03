const API_KEY = "97ca9ecd9926e0054f692df24ca3de56";
const city = "Taghazout"; 
const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;
const oceanURL = "https://api.stormglass.io/v2/weather/point?lat=30.5457&lng=-9.7084&params=swellHeight,swellPeriod";

fetch(url)
  .then(response => response.json())
  .then(data => {
    console.log(data); 
   
    document.getElementById("temp").innerText =
      `${data.main.temp}°C (High ${data.main.temp_max}° / Low ${data.main.temp_min}°)`;

   
    document.getElementById("wind").innerText =
      `${data.wind.speed} km/h • Gusts ${data.wind.gust || "N/A"} km/h`;

    
    document.getElementById("swell").innerText =
      `Wave data from another API`;
  })
  .catch(error => console.error("Error fetching data:", error));

  

fetch(oceanURL, {
  headers: {
    "Authorization": "55aaa220-a02d-11f0-8208-0242ac130006-55aaa2ac-a02d-11f0-8208-0242ac130006"
  }
})
  .then(res => res.json())
  .then(ocean => {
    console.log(ocean); 
    const swell = ocean.hours[0].swellHeight.sg;
    const period = ocean.hours[0].swellPeriod.sg;
    document.getElementById("swell").innerText =
      `${swell} m @ ${period}s • Clean`;
  })
  .catch(error => console.error("Error fetching swell data:", error));

