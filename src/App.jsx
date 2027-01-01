import Hero from "./Components/Hero/Hero";
import Modal from "./Components/Modal/Modal";
import Header from './Components/Header/Header'
import WeatherCards from "./Components/WeatherCards/WeatherCards";
import GlobalStyle from "./GlobalStyles";
import { WeatherProvider } from "./context/WeatherContext";
import Footer from "./Components/Footer/Footer";
import { useState } from "react";
import "./App.css";

function App() {

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [userName, setUserName] = useState("");

  return (
    <WeatherProvider>
      <GlobalStyle />
      <Footer />
      <Header onOpen={setIsModalOpen} userName={userName} />
      {isModalOpen === true && (
        <Modal onClose={setIsModalOpen} setUserName={setUserName} />
      )}
      <Hero />
      <WeatherCards />
    </WeatherProvider>
  );
}

export default App;
