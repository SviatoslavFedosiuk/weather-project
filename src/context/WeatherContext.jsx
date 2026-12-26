import { createContext, useContext, useEffect, useState } from "react";
import { getWeather } from "../../api/weather";

const WeatherContext = createContext(null);

export function WeatherProvider({ children }) {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchWeather = async (city = "Lviv") => {
    const cleanCity = city.toLowerCase().trim();
    if (!cleanCity) return;

    setLoading(true);
    setError(null);

    try {
      const data = await getWeather(cleanCity);
      setWeather(data);
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWeather("Lviv");
  }, []);

  return (
    <WeatherContext.Provider value={{ weather, loading, error, fetchWeather }}>
      {children}
    </WeatherContext.Provider>
  );
}

export function useWeather() {
  return useContext(WeatherContext);
}
