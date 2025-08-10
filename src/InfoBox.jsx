import React from 'react'
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import AcUnitIcon from '@mui/icons-material/AcUnit';
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';
import SunnyIcon from '@mui/icons-material/Sunny';

const InfoBox = ({ info }) => {
  const INIT_URL = "https://images.unsplash.com/photo-1545042679-41d22b2ca130?w=1200&auto=format&fit=crop&q=60";
  const HOT_URL = "https://images.unsplash.com/uploads/14121010130570e22bcdf/e1730efe?w=1200&auto=format&fit=crop&q=60";
  const COLD_URL = "https://images.unsplash.com/photo-1612208695882-02f2322b7fee?w=1200&auto=format&fit=crop&q=60";
  const RAIN_URL = "https://images.unsplash.com/photo-1509635022432-0220ac12960b?w=1200&auto=format&fit=crop&q=60";

  return (
    <div className="flex justify-center">
      <Card className="shadow-xl rounded-xl overflow-hidden border border-white/20 bg-white/80 backdrop-blur-lg w-full">
        <CardMedia
          sx={{ height: { xs: 110, sm: 140 } }}
          image={
            info.humidity > 80 ? RAIN_URL
              : info.temp > 15 ? HOT_URL
              : COLD_URL
          }
          title={info.weather}
          className="object-cover"
        />
        <CardContent className="p-3 md:p-4">
          <Typography
            gutterBottom
            variant="h6"
            component="div"
            className="flex items-center justify-between text-gray-800 font-bold text-sm md:text-base"
          >
            <span>{info.city}</span>
            <span className="flex items-center">
              {info.humidity > 80
                ? <ThunderstormIcon className="ml-2 text-blue-600 text-sm md:text-base" />
                : info.temp > 15
                  ? <SunnyIcon className="ml-2 text-yellow-500 text-sm md:text-base" />
                  : <AcUnitIcon className="ml-2 text-blue-400 text-sm md:text-base" />}
            </span>
          </Typography>

          <div className="grid grid-cols-2 gap-2 mt-2">
            <div className="bg-blue-50 rounded-lg p-2 text-center shadow-sm">
              <div className="text-blue-600 font-medium text-xs md:text-sm">Temperature</div>
              <div className="text-gray-800 font-semibold text-sm md:text-base">{info.temp} °C</div>
            </div>
            <div className="bg-green-50 rounded-lg p-2 text-center shadow-sm">
              <div className="text-green-600 font-medium text-xs md:text-sm">Humidity</div>
              <div className="text-gray-800 font-semibold text-sm md:text-base">{info.humidity}%</div>
            </div>
            <div className="bg-purple-50 rounded-lg p-2 text-center shadow-sm">
              <div className="text-purple-600 font-medium text-xs md:text-sm">Min Temp</div>
              <div className="text-gray-800 font-semibold text-sm md:text-base">{info.tempMin} °C</div>
            </div>
            <div className="bg-orange-50 rounded-lg p-2 text-center shadow-sm">
              <div className="text-orange-600 font-medium text-xs md:text-sm">Max Temp</div>
              <div className="text-gray-800 font-semibold text-sm md:text-base">{info.tempMax} °C</div>
            </div>
          </div>

          <div className="mt-3 text-center bg-gray-50 rounded-lg p-2 shadow-sm">
            <p className="text-gray-700 text-xs md:text-sm">
              The weather is <i className="font-medium">{info.weather}</i> and feels like {info.feelslike}
              <span className="font-semibold">{info.feelsLike}°C</span>
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default InfoBox
