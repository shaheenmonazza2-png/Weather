import React, { useState } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [input, setInput] = useState('');
  const [weather, setWeather] = useState({
    loading: false,
    data: {},
    error: false,
  });

  const search = (event) => {
    if (event.key === 'Enter') {
      setInput('');
      setWeather({ ...weather, loading: true });

      axios
        .get('https://api.openweathermap.org/data/2.5/weather', {
          params: {
            q: input,
            units: 'metric',
            appid: 'b1b15e8fa797225412429c1c50c122' // Your API key
          },
        })
        .then((response) => {
          console.log(response);
          setWeather({
            loading: false,
            data: response.data,
            error: false,
          });
        })
        .catch((error) => {
          console.error(error);
          setWeather({
            loading: false,
            data: {},
            error: true,
          });
        });
    }
  };

  return (
    <div className="app">
      <div className="search-container">
        <input
          type="text"
          className="city-search"
          placeholder="Enter City Name..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={search}
        />
      </div>

      {weather.loading && (
        <div className="loading">
          <p>Searching for data...</p>
        </div>
      )}

      {weather.error && (
        <div className="error-message">
          <p>City not found. Please try again!</p>
        </div>
      )}

      {weather.data && weather.data.main && (
        <div className="weather-card">
          <h2 className="city-name">
            {weather.data.name}, <span>{weather.data.sys.country}</span>
          </h2>
          <div className="temperature">
            {Math.round(weather.data.main.temp)}°C
          </div>
          <div className="weather-info">
            <p className="description">{weather.data.weather[0].description}</p>
            <p>Humidity: {weather.data.main.humidity}%</p>
            <p>Wind Speed: {weather.data.wind.speed} m/s</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;