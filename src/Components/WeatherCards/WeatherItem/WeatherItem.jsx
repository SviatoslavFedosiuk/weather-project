import { useWeather } from "../../../context/WeatherContext";
import { useState } from "react";
import {
  Heart,
  HeartFilled,
  CardItem,
  LocationRow,
  TimeTitle,
  ForecastButtons,
  ForecastBtn,
  DateRow,
  WeatherIcon,
  TempTitle,
  ActionsRow,
  IconButton,
  SeeMoreBtn,
} from "./WeatherItem.styled";
import { weatherDate } from "../../../../api/weather";


import { IoIosRefresh } from "react-icons/io";
import { TfiTrash } from "react-icons/tfi";
import sun from "../../../images/svg/sun.svg"




function WeatherItem({weather, id}) {

     const [isFavorite, setIsFavorite] = useState(false);
  const [pulseKey, setPulseKey] = useState(0);

     const getTime = (timezone) => {
  if (timezone == null) return "";

  const date = new Date(
    Date.now() + timezone * 1000
  );

  return date.toISOString().slice(11, 16);
};

  const dateInfo =
    weather?.current?.dt != null
      ? weatherDate(weather.current.dt, weather.current.timezone)
      : null;

  const formatDate = (dateInfo) => {
    if (!dateInfo) return "";

    const monthDate = new Date(`${dateInfo.monthYear} 1`);

    const month = String(monthDate.getMonth() + 1).padStart(2, "0");
    const day = String(dateInfo.day).padStart(2, "0");
    const year = monthDate.getFullYear();

    return `${day}.${month}.${year}`;
  };

    
      const handleToggleFavorite = () => {
        setIsFavorite((prev) => !prev);
        setPulseKey((prev) => prev + 1);
      };
    
      const regionNames = new Intl.DisplayNames(["en"], {
        type: "region",
      });
    
      const getCountryName = (countryCode) => {
        if (!countryCode || typeof countryCode !== "string") {
          return "";
        }
    
        return regionNames.of(countryCode.toUpperCase());
      };
    return (
         <CardItem key={id}>
                      <LocationRow>
                        <p>{weather?.current?.name}</p>
                        <p>{getCountryName(weather?.current?.sys?.country)}</p>
                      </LocationRow>
                      <TimeTitle>{getTime(weather?.current?.timezone)}</TimeTitle>
                      <ForecastButtons>
                        <ForecastBtn type="button">Hourly forecast</ForecastBtn>
                        <ForecastBtn type="button">Weekly forecast</ForecastBtn>
                      </ForecastButtons>
                      <DateRow>
                        <p>{formatDate(dateInfo)}</p>
                        <p>{dateInfo?.weekday ?? ""}</p>
                      </DateRow>
                      <WeatherIcon src={sun} alt="Sun" />
                      <TempTitle>{`${Math.round(weather?.current?.main?.temp)}°C`}</TempTitle>
                      <ActionsRow>
                        <IconButton type="button">
                          <IoIosRefresh />
                        </IconButton>
                        <IconButton
                          type="button"
                          onClick={handleToggleFavorite}
                          aria-pressed={isFavorite}
                          aria-label="Toggle favorite"
                        >
                          {isFavorite ? (
                            <HeartFilled key={pulseKey} $isFavorite $animate />
                          ) : (
                            <Heart key={pulseKey} $animate={pulseKey > 0} />
                          )}
                        </IconButton>
                        <SeeMoreBtn type="button">See more</SeeMoreBtn>
                        <IconButton type="button">
                          <TfiTrash />
                        </IconButton>
                      </ActionsRow>
                    </CardItem>
        
    )
}

export default WeatherItem