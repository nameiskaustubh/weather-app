import React from 'react'
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import { useState } from 'react';



const Searchbox = ({updateInfo}) => {
    const [city, setCity] = useState("");
    const [error, setError] = useState(false);
    const API_URL = "https://api.openweathermap.org/data/2.5/weather";
    const API_KEY = "7512da82d29fee860e05394c124d8b48";
   
   let getWeatherInfo = async () =>{

    try{
        let response = await fetch (`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`);
        let jsonResponse = await response.json();
        
        if (!response.ok) {
            throw new Error(jsonResponse.message || "City not found");
        }

        let result = {
            city : city,
            temp:jsonResponse.main.temp,
            tempMin: jsonResponse.main.temp_min,
            tempMax: jsonResponse.main.temp_max,
            humidity: jsonResponse.main.humidity,
            feelsLike: jsonResponse.main.feels_like,
            weather: jsonResponse.weather[0].description,
        };
        console.log(result);
        return result;
    }catch(err){
        throw err;
    }
   
   };

    let handleChange = (event) => {
        setCity(event.target.value);
    };
    let handleSubmit = async (evt) => {

        try {

            evt.preventDefault();
            console.log(city);
            setError(false);
            let newInfo = await getWeatherInfo();
            updateInfo(newInfo);
            setCity("");
        }catch (err){
            setError(true); 
        }
    };


  return (
    <div className="bg-white/80 rounded-2xl shadow-lg p-5">
    <form onSubmit={handleSubmit} className="space-y-4">
      <TextField
        id="city"
        label="City Name"
        variant="outlined"
        required
        value={city}
        onChange={handleChange}
        className="w-full"
      />
      <Button
        variant="contained"
        type="submit"
        className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white py-3 text-lg rounded-lg shadow-md"
      >
        Search
      </Button>
      {error && (
        <p className="mt-2 bg-red-100 text-red-600 border border-red-200 rounded-lg p-3 text-center font-medium">
          No Such Place Exists!
        </p>
      )}
    </form>
  </div>
  )
}

export default Searchbox