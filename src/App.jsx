import React, { useState } from "react";
import WeatherCard from "./WeatherCard";

export default function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);

  async function fetchWeather() {
    if (!city) return;

    const apiKey = "cf75bf460e22424fde53f909974208a9"; 
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    const res = await fetch(url);
    const data = await res.json();
    setWeather(data);
  }

  return (
    <div className="app-container">
      <h1 className="title">🌤 Live Weather</h1>

      <div className="search-box">
        <input
          type="text"
          placeholder="Enter city name..."
          onChange={(e) => setCity(e.target.value)}
        />
        <button onClick={fetchWeather}>Search</button>
      </div>

      {weather && <WeatherCard weather={weather} />}
    </div>
  );
}
