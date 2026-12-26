import Hero from "./Components/Hero/Hero";
import GlobalStyle from "./GlobalStyles";
import { WeatherProvider } from "./context/WeatherContext";
import "./App.css";

function App() {
  return (
    <WeatherProvider>
      <GlobalStyle />
      <Hero />
    </WeatherProvider>
  );
}

export default App;
