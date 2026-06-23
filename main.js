// API configuration
const api = {
  key: "fcc8de7015bbb202209bbf0261babf4c",
  base: "https://api.openweathermap.org/data/2.5/"
};

// get search box element
const searchbox = document.querySelector('.search-box');

// listen for enter key press
searchbox.addEventListener('keypress', function(evt) {
  if (evt.keyCode === 13) {
    let query = searchbox.value.trim();
    
    // make sure user actually typed something
    if (query !== '') {
      getResults(query);
    } else {
      alert('Please enter a city name');
    }
  }
});

// fetch weather data from API
function getResults(query) {
  fetch(`${api.base}weather?q=${query}&units=metric&APPID=${api.key}`)
    .then(response => {
      // check if city was found
      if (!response.ok) {
        throw new Error('City not found');
      }
      return response.json();
    })
    .then(data => {
      displayResults(data);
    })
    .catch(error => {
      alert('Could not find that city. Please try again.');
      console.error('Error:', error);
    });
}

// display the weather info on screen
function displayResults(weather) {
  // update city name and country
  let city = document.querySelector('.location .city');
  city.innerText = `${weather.name}, ${weather.sys.country}`;

  // update date
  let now = new Date();
  let date = document.querySelector('.location .date');
  date.innerText = dateBuilder(now);

  // update temperature
  let temp = document.querySelector('.current .temp');
  temp.innerHTML = `${Math.round(weather.main.temp)}<span>°c</span>`;

  // update weather description
  let weatherEl = document.querySelector('.current .weather');
  weatherEl.innerText = weather.weather[0].main;

  // update high/low temps
  let hilow = document.querySelector('.hi-low');
  hilow.innerText = `${Math.round(weather.main.temp_min)}°c / ${Math.round(weather.main.temp_max)}°c`;
}

// build a nice date string
function dateBuilder(d) {
  let months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];
  
  let days = [
    "Sunday", "Monday", "Tuesday", "Wednesday",
    "Thursday", "Friday", "Saturday"
  ];

  let day = days[d.getDay()];
  let date = d.getDate();
  let month = months[d.getMonth()];
  let year = d.getFullYear();

  return `${day} ${date} ${month} ${year}`;
}