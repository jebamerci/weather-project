import React, { useState } from "react";
import axios from "axios";

const WeatherApp = () => {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");

  const getWeather = async () => {
    if (!city) {
      setError("Please enter a city name");
      return;
    }
    setError("");
    const API_KEY = "f6af6969bd4bbeeeeee908c4fe80c2e9";
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;

    try {
      const response = await axios.get(url);
      setWeather({
        temp: response.data.main.temp,
        description: response.data.weather[0].description,
        cityName: response.data.name,
        main: response.data.weather[0].main,
      });
    } catch (err) {
      setError("City not found");
      setWeather(null);
    }
  };

  const renderWeatherIcon = (main) => {
    switch (main) {
      case "Clear":
        return "☀️";
      case "Clouds":
        return "☁️";
      case "Rain":
        return "🌧️";
      case "Snow":
        return "❄️";
      case "Thunderstorm":
        return "⚡";
      case "Drizzle":
        return "💧";
      case "Mist":
        return "🌫️";
      default:
        return "🌈";
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-400 to-indigo-600 p-4">
      <div className="bg-white bg-opacity-20 backdrop-blur-lg p-8 rounded-2xl shadow-2xl w-full max-w-md">
        <h1 className="text-3xl font-bold mb-6 text-center text-white drop-shadow-lg">
          Weather App
        </h1>
        <input
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Enter city"
          className="w-full p-3 border border-white border-opacity-40 rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-white focus:ring-opacity-50 placeholder-white text-white bg-transparent"
        />
        <button
          onClick={getWeather}
          className="w-full bg-white bg-opacity-30 text-white p-3 rounded-lg font-semibold hover:bg-opacity-50 transition"
        >
          Get Report
        </button>

        {error && <p className="text-red-200 mt-4 text-center">{error}</p>}

        {weather && (
          <div className="mt-8 text-center text-white">
            <div className="text-6xl">{renderWeatherIcon(weather.main)}</div>
            <h2 className="text-2xl font-bold mt-4">{weather.cityName}</h2>
            <p className="text-3xl mt-2">{weather.temp}°C</p>
            <p className="capitalize mt-1">{weather.description}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default WeatherApp;
