import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./components/Home";
import Instruments from "./components/instruments";
import Myself from "./components/Myself";
import Songs from "./components/Songs";

function App() {
  const [count, setCount] = useState(0);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/hangszerek" element={<Instruments />} />
        <Route path="/zeneszamok" element={<Songs />} />
        <Route path="/magunkrol" element={<Myself />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
