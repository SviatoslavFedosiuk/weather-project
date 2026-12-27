import { useState } from "react";
import { useWeather } from "../../context/WeatherContext";
import Loader from "./Loader/Loader";
import sun from "../../images/svg/sun.svg";
import {
  Heart,
  HeartFilled,
  CardsList,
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
} from "./WeatherCards.styled";
import { IoIosRefresh } from "react-icons/io";
import { TfiTrash } from "react-icons/tfi";

function WeatherCards() {
  const { weather, loading, error } = useWeather();
  const [isFavorite, setIsFavorite] = useState(false);
  const [pulseKey, setPulseKey] = useState(0);

  if (error) {
    return <p>Mistake</p>;
  }

  const handleToggleFavorite = () => {
    setIsFavorite((prev) => !prev);
    setPulseKey((prev) => prev + 1);
  };

  return (
    <>
      {loading && <Loader />}

      <CardsList>
        <CardItem>
          <LocationRow>
            <p>City</p>
            <p>Country</p>
          </LocationRow>
          <TimeTitle>Time</TimeTitle>
          <ForecastButtons>
            <ForecastBtn type="button">Hourly forecast</ForecastBtn>
            <ForecastBtn type="button">Weekly forecast</ForecastBtn>
          </ForecastButtons>
          <DateRow>
            <p>date</p>
            <p>weekday</p>
          </DateRow>
          <WeatherIcon src={sun} alt="Sun" />
          <TempTitle>Tempreture</TempTitle>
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
      </CardsList>
    </>
  );
}

export default WeatherCards;
