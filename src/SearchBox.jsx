import { dividerClasses } from '@mui/material/Divider';
import React, { useState } from 'react';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import "./SearchBox.css";
function SearchBox({updateInfo}) {
      const [city,setCity]= useState("");
      const [error,seterror]= useState(false);
   
    const API_URL= "https://api.openweathermap.org/data/2.5/weather";
    const API_KEY="507507716e1c96550df5dd5044636c13";
   
    let getWeather= async()=>{
       try{
         let response = await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`);
        let jsonResponse = await response.json();
        console.log(jsonResponse);

        let result ={
        city:city,
        temp: jsonResponse.main.temp,
        tempMIN: jsonResponse.main.temp_min,
        tempMAX: jsonResponse.main.temp_max,
        humidity: jsonResponse.main.humidity,
        feels_like: jsonResponse.main.feels_like,
        weather: jsonResponse.weather[0].description

    };
    console.log(result);
    return result;
       }
       catch(err){
        throw err;
       }
    }
    
   
    let handleChange = (evt)=>{
        setCity(evt.target.value)
    }

    let handleSubmit= async (evt)=>{
        try{
            evt.preventDefault();
        console.log(city);
        setCity("");
       let newinfo=await getWeather();
       updateInfo(newinfo);
        }
        catch(err){
            seterror(true);
        }
    }
    return ( 
    <div className='SearchBox'>
        <h1>this is our search box</h1>
        <form onSubmit={handleSubmit}>
            <TextField value={city} id="city" label="City Name " variant="outlined" onChange={handleChange} required/>
            <br /> <br />
            <Button  variant="contained" type='submit' >
             search
            </Button>
            {error && <p style={{color:"red"}}>NO SUCH PLACE EXIST !!</p> }
        </form>
    </div>
     );
}

export default SearchBox;