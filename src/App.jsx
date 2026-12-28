import Hero from "./Components/Hero/Hero";
import Modal from "./Components/Modal/Modal";
import Header from './Components/Header/Header'
import WeatherCards from "./Components/WeatherCards/WeatherCards";
import GlobalStyle from "./GlobalStyles";
import { WeatherProvider } from "./context/WeatherContext";
import { useState } from "react";
import "./App.css";

function App() {

  const [isModalOpen, setIsModalOpen] = useState(false)

  return (
    <WeatherProvider>
      <GlobalStyle />
      <Header onOpen={setIsModalOpen}/>
      {isModalOpen === true && <Modal onClose={setIsModalOpen}/>}
      <Hero />
      <WeatherCards/>
    </WeatherProvider>
  );
}

export default App;
