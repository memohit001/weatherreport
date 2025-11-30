import React from "react";

export default function WeatherCard({ weather }) {
  if (!weather || weather.cod !== 200) {
    return <p className="error">City not found ❌</p>;
  }

  return (
    <div className="weather-card fade-in">
      <h2>{weather.name}, {weather.sys.country}</h2>

      <p className="temp">{Math.round(weather.main.temp)}°C</p>
      <p>{weather.weather[0].main} - {weather.weather[0].description}</p>

      <div className="details">
        <p>Humidity: {weather.main.humidity}%</p>
        <p>Wind: {weather.wind.speed} km/h</p>
      </div>
    </div>
  );
}
