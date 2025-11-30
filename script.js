const API_KEY = 'b17b363928e7045f02301fc9832f15ea';
const units = 'metric';

const el = id => document.getElementById(id);
const showError = msg => el('error').textContent = msg || '';

async function fetchWeatherByCity(city) {
  showError('');
  if(!city) return showError('Please enter a city name');
  try{
    const q = encodeURIComponent(city);
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${q}&units=${units}&appid=${API_KEY}`;
    const res = await fetch(url);
    if(!res.ok) return showError('City not found or API error');
    const data = await res.json();
    render(data);
  }catch(e){
    showError('Network error');
  }
}

async function fetchWeatherByCoords(lat, lon){
  showError('');
  try{
    const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=${units}&appid=${API_KEY}`;
    const res = await fetch(url);
    if(!res.ok) return showError('Failed to fetch weather');
    const data = await res.json();
    render(data);
  }catch(e){ showError('Network error'); }
}

function render(data){
  if(!data) return;
  el('city').textContent = `${data.name || '—'}, ${data.sys && data.sys.country ? data.sys.country : ''}`;
  el('temp').textContent = Math.round(data.main.temp) + (units === 'metric' ? '°C' : '°F');
  el('desc').textContent = data.weather && data.weather[0] ? data.weather[0].description : '';
  el('meta').textContent = `Humidity: ${data.main.humidity}% · Wind: ${data.wind ? data.wind.speed : '--'}`;
}

// UI wiring
el('searchBtn').addEventListener('click', ()=> fetchWeatherByCity(el('cityInput').value.trim()));
el('cityInput').addEventListener('keydown', e => { if(e.key === 'Enter') el('searchBtn').click(); });
el('locBtn').addEventListener('click', ()=>{
  if(!navigator.geolocation) return showError('Geolocation not supported');
  showError('');
  navigator.geolocation.getCurrentPosition(pos => {
    fetchWeatherByCoords(pos.coords.latitude, pos.coords.longitude);
  }, err => showError('Unable to get location'));
});