import React from "react";
import logo from "../assets/sarikolilogo.png";
import "./navbar.css";

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <img src={logo} alt="Logo" className="logo-animated" />
        <span className="navbar-title">Ürün Takip Sistemi</span>
      </div>
      <ul className="navbar-links">
        <li>Anasayfa</li>
      </ul>
    </nav>
  );
}
