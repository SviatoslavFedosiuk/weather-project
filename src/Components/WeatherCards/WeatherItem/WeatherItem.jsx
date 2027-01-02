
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

function WeatherItem({ weather, id }) {
  const [pulseKey, setPulseKey] = useState(0);

  const { fetchWeather, setWeather, favorites, setFavorites } = useWeather();

  // is card saved
  const isFavorite = favorites.some((item) => item.cityId === id);

  // time
  const getTime = (timezone) => {
    if (timezone == null) return "";

    const date = new Date(Date.now() + timezone * 1000);
    return date.toISOString().slice(11, 16);
  };

  const dateInfo =
    weather?.current?.dt != null
      ? weatherDate(weather.current.dt, weather.current.timezone)
      : null;

  // date
  const formatDate = (dateInfo) => {
    if (!dateInfo) return "";

    const monthDate = new Date(`${dateInfo.monthYear} 1`);

    const month = String(monthDate.getMonth() + 1).padStart(2, "0");
    const day = String(dateInfo.day).padStart(2, "0");
    const year = monthDate.getFullYear();

    return `${day}.${month}.${year}`;
  };

  // country
  const regionNames = new Intl.DisplayNames(["en"], {
    type: "region",
  });

  const getCountryName = (countryCode) => {
    if (!countryCode || typeof countryCode !== "string") {
      return "";
    }

    return regionNames.of(countryCode.toUpperCase());
  };

  // liked yes or no
  const handleFavorite = () => {
    setPulseKey((prev) => prev + 1);

    setFavorites((prev) => {
      if (prev.some((item) => item.cityId === id)) {
        return prev.filter((item) => item.cityId !== id);
      }

      return [
        ...prev,
        {
          cityId: id,
          cityName: weather.current.name,
        },
      ];
    });
  };

  // delete
  const onHandleDelete = (cardId) => {
  setWeather((prev) => prev.filter((item) => item.id !== cardId));
};

  return (
    <CardItem>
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

      <WeatherIcon
  src={`https://openweathermap.org/img/wn/${weather.current.weather[0].icon}@2x.png`}
  alt={weather.current.weather[0].description}
/>

      <TempTitle>
        {`${Math.round(weather?.current?.main?.temp)}°C`}
      </TempTitle>

      <ActionsRow>
        <IconButton
          type="button"
          onClick={() => fetchWeather(weather.current.name)}
        >
          <IoIosRefresh />
        </IconButton>

        <IconButton
          type="button"
          onClick={handleFavorite}
          aria-label="Toggle favorite"
        >
          {isFavorite ? (
            <HeartFilled key={pulseKey} $isFavorite $animate />
          ) : (
            <Heart key={pulseKey} $animate={pulseKey > 0} />
          )}
        </IconButton>

        <SeeMoreBtn type="button">See more</SeeMoreBtn>

        <IconButton type="button" onClick={() => onHandleDelete(id)}>
          <TfiTrash />
        </IconButton>
      </ActionsRow>
    </CardItem>
  );
}

export default WeatherItem;
