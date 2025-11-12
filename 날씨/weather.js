let temp = document.querySelector("#temp");
let place = document.querySelector("#place");
let wind = document.querySelector("#wind");
let des = document.querySelector("#des");
let iconImg = document.querySelector("#icon");
let APIkey = "e62600eea10cc3f1c1755f3360075d0c";

weather = async (cityname) => {
  let response = await fetch(
    `https://api.openweathermap.org/data/2.5/weather?q=${cityname}&appid=${APIkey}&units=metric&lang=kr `
  );
  let data = await response.json();
  console.log(data);

  renderWeather(data);
};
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
// 01d : 맑음
// 02d : 약간구름
// 03d : 흐림
// 04d : 짙은 구름
// 09d : 소나기
// 10d : 비
// 11d: 천둥번개
// 13d : 눈
// 50d : 안개
