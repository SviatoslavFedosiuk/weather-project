import Hero from "./Components/Hero/Hero";
import Header from './Components/Header/Header'
import GlobalStyle from "./GlobalStyles";
import { WeatherProvider } from "./context/WeatherContext";
import "./App.css";

function App() {
  return (
    <WeatherProvider>
      <GlobalStyle />
      <Header/>
      <Hero />
    </WeatherProvider>
  );
}

export default App;
