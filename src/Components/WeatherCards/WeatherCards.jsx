import { useWeather } from "../../context/WeatherContext";
import { Container } from "../../Container.styled";
import WeatherItem from "./WeatherItem/WeatherItem";
import Loader from "./Loader/Loader";
import { CardsList } from "./WeatherCards.styled";
function WeatherCards() {
  const { weather, loading, error } = useWeather();

  if (error) {
    return <p>Mistake</p>;
  }

  return (
    <>
      <section>
        <Container>
          {loading && <Loader />}

          <CardsList>
            {weather.map((weath) => (
  <WeatherItem
  key={weath.id}
    id={weath.id}
    weather={weath}
  />
))}
          </CardsList>
        </Container>
      </section>
    </>
  );
}

export default WeatherCards;
