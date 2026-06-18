// import React from "react";
import HouseIcon from "../assets/real-estate-agent.svg";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav>
      <div className="nav-container">
        <Link to="/">
          <div className="nav-left">
            <img src={HouseIcon} alt="HouseImg" />
            <h3>Awaas vishwas</h3>
          </div>
        </Link>

        <div className="nav-right">
          <Link to="/login" className="nav-link">
            Login
          </Link>
          <Link to="/signup" className="nav-link">
            Signup
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
