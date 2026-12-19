import { NavLink } from "react-router-dom";
import AudioControls from "./AudioControls";
import pawLogo from "../assets/images/catPaw.png";
import "../styles/navbar.css";

function Navbar() {
  return (
    <header className="navbar">
      <NavLink to="/" className="brand" aria-label="Home">
        <img src={pawLogo} alt="Paw Logo" className="brand-logo" />
      </NavLink>

      <nav className="navigation-glass">
        <NavLink to="/" end className="nav-link">
          Home
        </NavLink>

        <NavLink to="/fun-zone" className="nav-link">
          Fun Zone
        </NavLink>
      </nav>

      <AudioControls />
    </header>
  );
}

export default Navbar;
