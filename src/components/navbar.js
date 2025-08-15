import React from "react";
import logo from "../assets/sarikolilogo.png";
import usericon from "../assets/usericon.png";
import "./navbar.css";


export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <img src={logo} alt="Logo" className="logo-anasayfa" />
        <span className="navbar-title">Ürün Takip Sistemi</span>
      </div>
      <ul className="navbar-links">
        
        <li><div>
          <img src={usericon} alt="Logo" className="logo-animated" />

        </div></li>
      </ul>
    </nav>
  );
}
