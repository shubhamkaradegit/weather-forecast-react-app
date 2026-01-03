import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import "./SearchBox.css"
import { useState } from 'react';
import React from 'react';

export default function SearchBox({ updateInfo }) {
    let [city, setCity] = useState("");
    let [error, setError] = useState(false);
    const API_URL = "https://api.openweathermap.org/data/2.5/weather";
    // eslint-disable-next-line no-undef
    const API_KEY = process.env.REACT_APP_WEATHER_API_KEY;

    let getWeatherInfo = async () => {
        // eslint-disable-next-line no-useless-catch
        try {
            let responce = await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`);
            let jsonResponce = await responce.json();
            // console.log(jsonResponce);
            let result = {
                city: city,
                temp: jsonResponce.main.temp,
                tempMin: jsonResponce.main.temp_min,
                tempMax: jsonResponce.main.temp_max,
                humidity: jsonResponce.main.humidity,
                feelsLike: jsonResponce.main.feels_like,
                weather: jsonResponce.weather[0].description,
            };
            console.log(result);
            return result;
        }catch (err) {
            throw err;
        };
    };
    let handleChange = (event) => {
        setCity(event.target.value);
    }

    let handleSubmit = async (event) => {
        try {
            event.preventDefault();
            console.log(city);
            setCity("");
            let newInfo = await getWeatherInfo();
            updateInfo(newInfo);
        // eslint-disable-next-line no-unused-vars
        } catch (err) {
            setError(true);
        }
    }
    return (
        <div className='SearchBox'>
            <form onSubmit={handleSubmit}>
                <TextField id="city" label="City Name" variant="outlined" value={city} onChange={handleChange} required />
                <br /><br />
                <Button variant="contained" type="submit" onClick={getWeatherInfo}>Search</Button>
                {error && <p style={{color : "red"}}>No such place exits!</p>}
            </form>
        </div>
    )
}