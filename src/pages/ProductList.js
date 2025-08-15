import React, { useState, useEffect, useCallback } from "react";
import { getJwtProducts } from "../api";
import Sidebar from "../components/sidebar";
import "./ProductList.css";
import Navbar from "../components/navbar";
import "../components/navbar"

export default function ProductList({ token, handleLogout }) {
  const [products, setProducts] = useState([]);

  // Sayfa açıldığında ürünleri otomatik getir
  
 const fetchProducts = useCallback(async () => {
    try {
        const data = await getJwtProducts(token);
        setProducts(data);
    } catch (err) {
        alert(err.message);
    }
}, [token]); // token değişirse fetchProducts güncellenir

useEffect(() => {
    fetchProducts();
}, [fetchProducts]);
  return (

    <>
    <Navbar handleLogout = {handleLogout}>
    </Navbar>

    <div className="product-page">
      <Sidebar />
      <div className="product-container">
        <h1>Ürün Listesi</h1>
        <ul className="product-list">
          {products.map((urun) => (
            <li key={urun.urunID}>
              <strong>Kod:</strong> {urun.urunKodu} | <strong>Stok:</strong> {urun.stokSayisi}
            </li>
          ))}
        </ul>
        <button className="logout-button" onClick={handleLogout}>
          Çıkış
        </button>
      </div>
    </div>
    </>
    
  );
}
