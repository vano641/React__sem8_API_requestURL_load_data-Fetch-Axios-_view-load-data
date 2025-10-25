import React, { useState, useEffect } from "react";
import axios from "axios";
import "./WeatherComponent.css";

const WeatherComponent = () => {
    const defaultCity = "Москва";
    const [weatherData, setWeatherData] = useState(null);
    const [city, setCity] = useState(defaultCity);
    const [error, setError] = useState(null);

    const handleCityChange = (e) => {
        setCity(e.target.value);
    };

    // Функция для получения данных о погоде
    const getWeather = () => {
        if (!city) return;

        // const apiUrl = `http://api.openweathermap.org/data/2.5/weather?q=${city}&
        // appid=07e7b6e019f01b8f08d65c08b149c873`; КЛЮЧ ПРЕПОДОВАТЕЛЯ

        // МОЙ КЛЮЧ
        const apiUrl = `http://api.openweathermap.org/data/2.5/forecast?q=${city}&appid={07e7b6e019f01b8f08d65c08b149c873}`

        // http://api.openweathermap.org/data/2.5/forecast?id=${city}&appid={07e7b6e019f01b8f08d65c08b149c873}

        axios.get(apiUrl)
            .then((response) => {
                setWeatherData(response.data);
                setError(null);
            })
            .catch((err) => {
                setError("Город не найден");
                setWeatherData(null);
            });
    };
    // Используем useEffect, чтобы получить данные о погоде при монтировании компонента
    useEffect(() => {
        getWeather();
    }, []); // Пустой массив означает, что эффект будет вызван только при монтировании компонента

    return (
        <div className="weather-container">
            <input 
                type="text"
                placeholder="Введите город"
                value={city}
                onChange={handleCityChange}
            />
            <button onClick={getWeather}>Поиск</button>

            {error && <div className="error">{error}</div>}
            {weatherData && (
                <div className="weather-info">
                    <h3>{weatherData.name}</h3>
                    <p>Температура: {Math.round(weatherData.main.temp - 273.15)} C</p>
                    <p>Влажность: {weatherData.main.humidity} %</p>
                    <p>Давление: {weatherData.main.pressure} hPa</p>
                    <p>Скорость ветра: {weatherData.wind.speed} м/с</p>
                    <p>Описание: {weatherData.weather[0].description}</p>
                </div>
            )}
        </div>
    )

}

export default WeatherComponent;