import { createContext, useContext, useEffect, useState } from "react";
import { getWeather } from "../../api/weather";

const WeatherContext = createContext(null);

export function WeatherProvider({ children }) {
  const [weather, setWeather] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchValue, setSearchValue] = useState("");

  const fetchWeather = async (city) => {
  const cleanCity = city.toLowerCase().trim();

  setLoading(true);
  setError(null);
  setSearchValue(cleanCity);

  try {
    const data = await getWeather(cleanCity);

    setWeather((prevWeather) => {
      const existingCity = prevWeather.find(
        (item) =>
          item.current.name.toLowerCase() === cleanCity
      );

      if (existingCity) {
        return prevWeather.map((item) =>
          item.id === existingCity.id
            ? { ...item, ...data }
            : item
        );
      }

      return [
        ...prevWeather,
        {
          id: Date.now(),
          ...data,
        },
      ];
    });
  } catch (err) {
    setError(err);
  } finally {
    setLoading(false);
  }
};

  useEffect(() => {
    fetchWeather("Kyiv");
  }, []);

  return (
    <WeatherContext.Provider value={{ weather, setWeather, loading, error, fetchWeather }}>
      {children}
    </WeatherContext.Provider>
  );
}

export function useWeather() {
  return useContext(WeatherContext);
}
