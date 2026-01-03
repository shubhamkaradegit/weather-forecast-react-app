import { useState } from "react";
import InfoBox from "./InfoBox";
import SearchBox from "./SearchBox";

export default function WeatherApp() {
    let [weatherInfo, setWeatherInfo] = useState(
        {
            city: 'Delhi',
            temp: 15.05,
            tempMin: 15.05,
            tempMax: 15.05,
            humidity: 82,
            feelsLike: 14.75,
            weather: "mist",
        });

        let updateInfo = (newInfo)=>{
            setWeatherInfo(newInfo);
        }
    return (
        <div className="WeatherApp">
            <h1 style={{ textAlign: "center" }}>Weather App By Shubham</h1>
            <SearchBox updateInfo={updateInfo}/>
            <InfoBox info={weatherInfo}/>
        </div>
    )
}