import React from "react";
import { Link } from "react-router-dom";
import "./sidebar.css";

export default function Sidebar() {
  return (
    <div className="sidebar">
      <h1 style={{ textAlign: "center" }}>Menü</h1>
      <ul>
        <li>
          <Link to="/urun-listesi" style={{ color: "inherit", textDecoration: "none" }}>
            Ürün Listesi
          </Link>
        </li>
        <li>Sanat Galerisi</li>
      </ul>
    </div>
  );
}
