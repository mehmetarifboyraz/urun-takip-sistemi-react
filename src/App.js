import React, { useState } from "react";
import Login from "./pages/login";
import ProductList from "./pages/ProductList";

function App() {
  const [token, setToken] = useState(localStorage.getItem("token") || ""); // useState kullanılmasının sebebi, token React state içerisinde tutulur ve sayfayı yenilemeye gerek kalmadan ilgili yerlerin güncellenmesini sağlar. 

  function handleLogout () {
    localStorage.removeItem("token");
    setToken(""); // react state null'lanıyor (token değeri siliniyor) ve App.js tekrardan çalışıyor böylece tekarardan login ekranına dönüyoruz.
  };

  if (!token) { 
    return <Login setToken={setToken} />; // token yoksa login sayfasını başlatır. setToken burada prop olarak Logine gidiyor ve setToken'i değiştirme imkanımız oluyor.
  }

  return <ProductList token={token} handleLogout={handleLogout} />; // token varsa ProductList sayfasını açar.
}

export default App;
