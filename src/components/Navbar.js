// components/Navbar.js
import { NavLink } from "react-router-dom";
import "./Navbar.css"; // optional if you want separate styling

function Navbar() {
  return (
    <nav className="navbar navbar-expand bg-light p-3 mb-4">
      <ul className="nav">
        <li className="nav-item">
          <NavLink className="nav-link" to="/">Home</NavLink>
        </li>

        <li className="nav-item">
          <NavLink className="nav-link" to="/about">About</NavLink>
        </li>

        <li className="nav-item">
          <NavLink className="nav-link" to="/contact">Contact</NavLink>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;
