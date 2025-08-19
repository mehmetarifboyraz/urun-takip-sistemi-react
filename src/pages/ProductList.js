import React, { useState, useEffect, useCallback } from "react";
import { getJwtProducts } from "../api";
import Sidebar from "../components/sidebar";
import Navbar from "../components/navbar";
import "./ProductList.css";

export default function ProductList({ token, handleLogout }) {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState(""); // arama metni
  const [filteredProducts, setFilteredProducts] = useState([]);

  const fetchProducts = useCallback(async () => {
    try {
      const data = await getJwtProducts(token);
      setProducts(data);
      setFilteredProducts(data); // başlangıçta tüm ürünler
    } catch (err) {
      alert(err.message);
    }
  }, [token]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  // Arama metni değiştiğinde filtrele
  useEffect(() => {
  const filtered = products.filter((urun) => {
    return (
      urun.urunKodu.toString().toLowerCase().includes(search.toLowerCase()) ||
      urun.urunAdiID.toString().toLowerCase().includes(search.toLowerCase()) ||
      urun.sonTuketimTarihi.toString().toLowerCase().includes(search.toLowerCase()) ||
      urun.kayitTarihi.toString().toLowerCase().includes(search.toLowerCase()) ||
      urun.stokSayisi.toString().includes(search)
    );
  });
  setFilteredProducts(filtered);
}, [search, products]);


  return (
    <>
      <Navbar handleLogout={handleLogout} />

      <div className="product-page">
        <Sidebar />

        <div className="product-container">
          <h1>Ürün Listesi</h1>

          {/* Arama çubuğu */}
          <input
            type="text"
            placeholder="Ürün ara..."
            className="product-search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <div className="product-list-container">
            {/* Başlık satırı */}
            <div className="product-list-header">
              <div>Stok Sayısı</div>
              <div>STT</div>
              <div>Kayıt Tarihi</div>
              <div>Ürün Kodu</div>
              <div>Ürün Adı ID</div>
              <div>Resim</div>
            </div>

            {/* Veri satırları */}
            {filteredProducts.map((urun) => (
              <div key={urun.urunID} className="product-list-row">
                <div>{urun.stokSayisi}</div>
                <div>{urun.sonTuketimTarihi}</div>
                <div>{urun.kayitTarihi}</div>
                <div>{urun.urunKodu}</div>
                <div>{urun.urunAdiID}</div>
                <div>
                  <img
                    src={`data:image/png;base64,${urun.resim}`}
                    alt="Ürün resmi"
                    className="product-image"
                  />
                </div>

                <div><button>Düzenle</button></div>
              </div>
            ))}
          </div>

          <button className="logout-button" onClick={handleLogout}>
            Çıkış
          </button>
        </div>
      </div>
    </>
  );
}
