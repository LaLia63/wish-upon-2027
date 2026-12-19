import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./sections/Home";
import FunZone from "./sections/FunZone";
import "./styles/home.css";
import "./styles/funzone.css";
import "./styles/navbar.css";
import "./styles/global.css";

function App() {
  return (
    <div className="app">
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/fun-zone" element={<FunZone />} />
      </Routes>
    </div>
  );
}

export default App;
