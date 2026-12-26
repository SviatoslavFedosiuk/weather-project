const URL = "https://api.openweathermap.org/data/2.5";

export const getWeather = async (city) => {
  const apiKey = import.meta.env.VITE_WEATHER_API_KEY;
  if (!apiKey) {
    throw new Error("Не знайдено VITE_WEATHER_API_KEY");
  }

  const cleanCity = city.trim();
  const query = `q=${encodeURIComponent(cleanCity)}&units=metric&appid=${apiKey}`;

  const [weatherRes, forecastRes] = await Promise.all([
    fetch(`${URL}/weather?${query}`),
    fetch(`${URL}/forecast?${query}`),
  ]);

  if (!weatherRes.ok || !forecastRes.ok) {
    throw new Error("Помилка підключення до API");
  }

  return {
    current: await weatherRes.json(),
    forecast: await forecastRes.json(),
  };
};

function handleSuffix(day) {
  if (day >= 11 && day <= 13) return "th";
  if (day % 10 === 1) return "st";
  if (day % 10 === 2) return "nd";
  if (day % 10 === 3) return "rd";
  return "th";
}

export function weatherDate(dtSec, timezoneOffsetSec = 0) {
  const date = new Date((dtSec + timezoneOffsetSec) * 1000);

  return {
    monthYear: date.toLocaleDateString("en-US", {
      month: "long",
      year: "numeric",
      timeZone: "UTC",
    }),
    weekday: date.toLocaleDateString("en-US", {
      weekday: "long",
      timeZone: "UTC",
    }),
    day: date.getUTCDate(),
    suffix: handleSuffix(date.getUTCDate()),
  };
}
