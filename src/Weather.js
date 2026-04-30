import React, { useState } from "react";
import "./Weather.css";
import axios from "axios";

function Weather() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleCityChange = (e) => {
    setCity(e.target.value);
  };

  const handleClick = async () => {
    setError(null); //Clears any previous error.
    setLoading(true); //Sets loading to true to indicate the request is starting.
    try {
      const response = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${"64ae23d037effccc7889c024d1dc2512"}`,
      );
      setWeather(response);
      console.log("Fetching data is:", response);
    } catch (error) {
      console.error("Error fetching data:", error);
      setError("City not found or network error.");
    } finally {
      setLoading(false);
    }
  };

  // return (
  //     <div className='weather-container'>
  //         <h1 className='app-title'>Weather App</h1>
  //         <input
  //             type='text'
  //             placeholder='Enter City Name'
  //             value={city}
  //             onChange={handleCityChange}
  //         /><br /><br />

  //         <button onClick={handleClick} disabled={!city || loading}>
  //             {loading ? 'Loading...' : 'Get Weather'}
  //         </button>

  //         {error && <p className='error'>{error}</p>}

  //         {weather && (
  //             <>
  //                 <h3>{weather.data.name}</h3>
  //                 <p>Temp is {weather.data.main.temp}°C</p>
  //                 <p>{weather.data.weather[0].description}</p>
  //             </>
  //         )}
  //     </div>
  // );
  return (
    <div className="app-wrapper">
      <div className="weather-container">
        <h1 className="app-title">🌤 Weather App</h1>

        <div className="search-box">
          <input
            type="text"
            placeholder="Enter city..."
            value={city}
            onChange={handleCityChange}
          />
          <button onClick={handleClick} disabled={!city || loading}>
            {loading ? "..." : "Search"}
          </button>
        </div>

        {error && <p className="error">{error}</p>}

        {weather && (
          <div className="weather-card">
            <h2>{weather.data.name}</h2>

            <img
              src={`https://openweathermap.org/img/wn/${weather.data.weather[0].icon}@2x.png`}
              alt="weather icon"
            />

            <h1>{Math.round(weather.data.main.temp)}°C</h1>
            <p className="description">{weather.data.weather[0].description}</p>

            <div className="extra-info">
              <div>
                <span>💧 Humidity</span>
                <p>{weather.data.main.humidity}%</p>
              </div>
              <div>
                <span>🌬 Wind</span>
                <p>{weather.data.wind.speed} km/h</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Weather;
