import { useState } from "react";
import {
  HeroSec,
  Title,
  List,
  Text,
  Form,
  Input,
  SearchButton,
} from "./Hero.styled";
import { useWeather } from "../../context/WeatherContext";
import { Container } from "../../Container.styled";
import { HiMagnifyingGlass } from "react-icons/hi2";
import { weatherDate } from "../../../api/weather";

function Hero() {
  const { weather, loading, error, fetchWeather } = useWeather();
  const [inputValue, setInputValue] = useState("");

  const dateInfo = weather?.current
    ? weatherDate(weather.current.dt, weather.current.timezone)
    : null;

  const handleSubmit = (e) => {
    e.preventDefault();

     if (inputValue === "") {
      return
    }

    fetchWeather(inputValue);
  };

  return (
    <HeroSec>
      <Container>
        <Title>Weather dashboard</Title>
        <List>
          <li>
            <Text>
              Create your personal list of favorite cities and always be aware
              of the weather.
            </Text>
          </li>
          <li>
            <Text>
              {loading && "Loading date..."}
              {!loading && error && "Failed to load date"}
              {!loading && !error && dateInfo && (
                <>
                  {dateInfo.monthYear}
                  <br />
                  {dateInfo.weekday}, {dateInfo.day}
                  <sup>{dateInfo.suffix}</sup>
                </>
              )}
            </Text>
          </li>
        </List>
        <Form onSubmit={handleSubmit}>
          <Input
            type="text"
            placeholder="Search location..."
            aria-label="Search location"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
          />
          <SearchButton type="submit" aria-label="Search">
            <HiMagnifyingGlass />
          </SearchButton>
        </Form>
      </Container>
    </HeroSec>
  );
}

export default Hero;
