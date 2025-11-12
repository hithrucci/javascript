let temp = document.querySelector("#temp");
let place = document.querySelector("#place");
let wind = document.querySelector("#wind");
let des = document.querySelector("#des");
let iconImg = document.querySelector("#icon");
let APIkey = "e62600eea10cc3f1c1755f3360075d0c";
let lat = document.querySelector("#lat");
let long = document.querySelector("#long");

getLocation();
function getLocation() {
  navigator.geolocation.getCurrentPosition(success);
}

async function success(position) {
  lat = position.coords.latitude;
  long = position.coords.longitude;
  console.log(lat, long);

  let response = await fetch(
    `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${long}&appid=${APIkey}&units=metric&lang=kr `
  );
  let data = await response.json();
  console.log(data);
  renderWeather(data);

  weather = async () => {
    let response = await fetch(
      `https://pro.openweathermap.org/data/2.5/forecast/hourly?lat=${lat}&lon=${long}&appid=${APIkey}`
    );
    let data = await response.json();
    rednerWeather(data);
  };

  weather = async (cityname) => {
    let response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${cityname}&lat=${lat}&lon=${long}&appid=${APIkey}&units=metric&lang=kr `
    );
    let data = await response.json();
    console.log(data);
    renderWeather(data);
  };
}
renderWeather = (data) => {
  let temp2 = data.main.temp;
  //   console.log(temp2);
  temp.textContent = Math.round(temp2);

  let name2 = data.name;
  //   console.log(name2);
  place.textContent = name2;

  let wind2 = data.wind.speed;
  //   console.log(wind2);
  wind.textContent = Math.round(wind2);

  let des2 = data.weather[0].description;
  //   console.log(des2);
  des.textContent = des2;

  let icon = data.weather[0].icon;
  let iconUrl = `http://openweathermap.org/img/wn/${icon}.png`;
  iconImg.src = iconUrl;
};
