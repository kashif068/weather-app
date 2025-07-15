import React, { useState } from 'react';
import './Weather.css';
import axios from 'axios';

function Weather() {
    const [city, setCity] = useState('');
    const [weather, setWeather] = useState(null);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);

    const handleCityChange = (e) => {
        setCity(e.target.value);
    };

    const handleClick = async () => {
        setError(null);  //Clears any previous error.
        setLoading(true);  //Sets loading to true to indicate the request is starting.
        try {
            const response = await axios.get(
                `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${'64ae23d037effccc7889c024d1dc2512'}`
            );
            setWeather(response);
            console.log('Fetching data is:', response);
        } catch (error) {
            console.error('Error fetching data:', error);
            setError('City not found or network error.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className='weather-container'>
            <h1 className='app-title'>Weather App</h1>
            <input
                type='text'
                placeholder='Enter City Name'
                value={city}
                onChange={handleCityChange}
            /><br /><br />

            <button onClick={handleClick} disabled={!city || loading}>
                {loading ? 'Loading...' : 'Get Weather'}
            </button>

            {error && <p className='error'>{error}</p>}

            {weather && (
                <>
                    <h3>{weather.data.name}</h3>
                    <p>Temp is {weather.data.main.temp}°C</p>
                    <p>{weather.data.weather[0].description}</p>
                </>
            )}
        </div>
    );
}

export default Weather;
