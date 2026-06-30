import React from "react";
import logo from "../images/logo.webp";

const NavBar = () => {
  return (
    <nav className="navbar">
      <img src={logo} alt="KFC Logo" />

      <ul>
        <li>MENU</li>
        <li>LOCATION</li>
        <li>ABOUT</li>
        <li>CONTACT</li>
      </ul>

      <button className="btn1">LOGIN</button>
    </nav>
  );
};

export default NavBar;
