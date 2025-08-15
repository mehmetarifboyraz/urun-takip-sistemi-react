import React, { useState } from "react";
import { getJwtProducts } from "../api";

export default function ProductList({ token, handleLogout }) {
  const [products, setProducts] = useState([]);

  const fetchProducts = async () => {
    try {
      const data = await getJwtProducts(token);
      setProducts(data);
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div style={{ textAlign: "center" }}>
      <h1>Ürün Listesi</h1>
      <button onClick={fetchProducts}>Ürünleri Getir</button>
      <button onClick={handleLogout} style={{ marginLeft: "10px" }}>
        Çıkış Yap
      </button>

      <ul style={{ listStyle: "none", marginTop: "20px" }}>
        {products.map((urun) => (
          <li key={urun.urunID}>
            <strong>Kod:</strong> {urun.urunKodu} | <strong>Stok:</strong> {urun.stokSayisi}
          </li>
        ))}
      </ul>
    </div>
  );
}
