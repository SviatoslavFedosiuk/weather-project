
import { createContext, useContext, useEffect, useState } from "react";
import { getWeather } from "../../api/weather";

const WeatherContext = createContext(null);

export function WeatherProvider({ children }) {
  const [weather, setWeather] = useState(() => {
    try {
      const savedWeather = localStorage.getItem("weatherCities");
      return savedWeather ? JSON.parse(savedWeather) : [];
    } catch {
      return [];
    }
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searchValue, setSearchValue] = useState("");

  const [favorites, setFavorites] = useState(() => {
    try {
      const savedFavorites = localStorage.getItem("favorites");
      return savedFavorites ? JSON.parse(savedFavorites) : [];
    } catch {
      return [];
    }
  });

  const fetchWeather = async (city) => {
    const cleanCity = city.toLowerCase().trim();

    if (!cleanCity) return;

    setLoading(true);
    setError(null);
    setSearchValue(cleanCity);

    try {
      const data = await getWeather(cleanCity);

      setWeather((prevWeather) => {
        const existingCity = prevWeather.find(
          (item) =>
            item.current.name.toLowerCase() ===
            data.current.name.toLowerCase()
        );

        if (existingCity) {
          return prevWeather.map((item) =>
            item.id === existingCity.id ? { ...item, ...data } : item
          );
        }

        return [
          ...prevWeather,
          {
            ...data,
            id: data.current.id,
          },
        ];
      });
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  };

  // save all cards
  useEffect(() => {
    localStorage.setItem("weatherCities", JSON.stringify(weather));
  }, [weather]);

  // save liked cards
  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  return (
    <WeatherContext.Provider
      value={{
        weather,
        setWeather,
        loading,
        favorites,
        setFavorites,
        error,
        fetchWeather,
        searchValue,
        setSearchValue,
      }}
    >
      {children}
    </WeatherContext.Provider>
  );
}

export function useWeather() {
  return useContext(WeatherContext);
}
