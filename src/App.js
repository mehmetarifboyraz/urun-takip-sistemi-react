import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/login";
import ProductList from "./pages/ProductList";

function App() {
  const [token, setToken] = useState(localStorage.getItem("token") || "");

  function handleLogout() {
    localStorage.removeItem("token");
    setToken("");
  }

  if (!token) {
    return <Login setToken={setToken} />;
  }

  return (
    <Router>
      <Routes>
        {/* Token varsa ProductList sayfasına yönlendir */}
        <Route
          path="/urun-listesi"
          element={<ProductList token={token} handleLogout={handleLogout} />}
        />

        {/* Ana sayfa olarak / de /urun-listesi yönlendirebilir */}
        <Route path="/" element={<Navigate to="/urun-listesi" />} />
      </Routes>
    </Router>
  );
}

export default App;
