import React, { useState } from 'react';
import "./WeatherApp.css";
import InfoBox from './InfoBox';
import SearchBox from './SearchBox';
function WeatherApp() {
    const [weatherInfo, setWeatherInfo]= useState({
        city:"Delhi",
feelslike: 24.67,
humidity: 78,
temp: 25.05,
tempMAX: 25.05,
tempMIN: 25.05,
weather: "haze",
    })

    let updateInfo=(newinfo)=>{
        setWeatherInfo(newinfo)
    }
    return ( 
        <div className='WeatherApp' style={{textAlign: "center"}}>
            <h1 className='heading'>WeatherApp</h1>
            <SearchBox updateInfo={updateInfo}/>
            <InfoBox info={weatherInfo} />
        </div>
     );
}

export default WeatherApp;