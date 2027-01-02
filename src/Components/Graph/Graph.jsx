import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Line } from "react-chartjs-2";
import { Container } from "../../Container.styled";
import { useState, useEffect } from "react";
import { GraphBox } from "./Graph.styled";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
);

const API_KEY = "5f777d47cde0e9be1fea480afdb12024";
const URL = `https://api.openweathermap.org/data/2.5/forecast?q=Kyiv&appid=${API_KEY}&units=metric`;

function Graph() {
  const [weather, setWeather] = useState([]);

  useEffect(() => {
    fetch(URL)
      .then((res) => res.json())
      .then((data) => setWeather(data.list));
  }, []);

  const hours = weather.slice(0, 20).map((item) => item.dt_txt.slice(11, 16));
  const temperatures = weather.slice(0, 20).map((item) => item.main.temp);

  const data = {
    labels: hours,
    datasets: [
      {
        label: "Temperature °C",
        data: temperatures,
        borderColor: "#ffa45c",
        borderWidth: 2,
        pointRadius: 0,
        tension: 0.3,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        display: false,
      },
      title: {
        display: true,
        text: "Hourly forecast",
        align: "start",
      },
    },
    scales: {
      x: {
        position: "top",
        type: "category",
        ticks: {
          display: true,
          autoSkip: false,
          minRotation: 0,
          maxRotation: 0,
          callback: function (value) {
            const hour = this.getLabelForValue(value);
            const date = new Date(`2027-01-01T${hour}:00`);

            return date
              .toLocaleTimeString("en-US", {
                hour: "numeric",
                hour12: true,
              })
              .toLowerCase()
              .replace(" ", "");
          },
        },
      },
      y: {
        position: "left",
        grid: {
          color: "rgba(0, 0, 0, 0.1)",
        },
        ticks: {
          callback: (value) => `${value}°C`,
        },
      },
    },
  };

  return (
    <>
      <GraphBox className="graphBox">
        <Container>
          <Line data={data} options={options} />
        </Container>
      </GraphBox>
    </>
  );
}

export default Graph;
