import React, { useState, useEffect, useCallback } from "react";
import { getJwtProducts } from "../api";
import Sidebar from "../components/sidebar";
import Navbar from "../components/navbar";
import "./ProductList.css";
import updateicon from "../assets/updateicon.png";
import UpdateModal from "../modals/UpdateModal.js";
import deleteicon from "../assets/deleteicon.png"
import { JwtDelete } from "../api.js";

export default function ProductList({ token, handleLogout }) {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [filteredProducts, setFilteredProducts] = useState([]);

  // Modal için state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

   const fetchProducts = useCallback(async () => {
    try {
      const data = await getJwtProducts(token);
      setProducts(data);
      setFilteredProducts(data);
    } catch (err) {
      alert(err.message);
    }
  }, [token]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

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

  // Modal açma
  const openModal = (urun) => {
    setSelectedProduct(urun);
    setIsModalOpen(true);
  };

  // Modal kapama
  const closeModal = () => {
    setSelectedProduct(null);
    setIsModalOpen(false);
  };

  // Form değişikliklerini yakala
  const handleChange = (e) => {
    const { name, value } = e.target;
    setSelectedProduct((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Güncelleme kaydet
  const handleSave = () => {
    console.log("Güncellenen ürün:", selectedProduct);

    setProducts((prev) =>
      prev.map((urun) =>
        urun.urunID === selectedProduct.urunID ? selectedProduct : urun
      )
    );
    setFilteredProducts((prev) =>
      prev.map((urun) =>
        urun.urunID === selectedProduct.urunID ? selectedProduct : urun
      )
    );

    closeModal();
  };

  return (
    <>
      <Navbar/>

      <div className="product-page">
        <Sidebar />

        <div className="product-container">
          <h1>Ürün Listesi</h1>

          <input
            type="text"
            placeholder="Ürün ara..."
            className="product-search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <div className="product-list-container">
            <div className="product-list-header">
              <div>Stok Sayısı</div>
              <div>STT</div>
              <div>Kayıt Tarihi</div>
              <div>Ürün Kodu</div>
              <div>Ürün Adı ID</div>
              <div>Resim</div>
            </div>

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
                <div>
                  <img
                    className="update-icon color-shift"
                    src={updateicon}
                    alt="düzenle icon"
                    onClick={() => openModal(urun)}
                  />
                
                  <img
                    className="update-icon color-shift"
                    src={deleteicon}
                    alt="düzenle icon"
                    onClick={JwtDelete}
                  />
                </div>
              </div>
            ))}
          </div>

          <button className="logout-button" onClick={handleLogout}>
            Çıkış
          </button>
        </div>
      </div>

      {/* Modal çağrısı */}
      {isModalOpen && (
        <UpdateModal
          product={selectedProduct}
          onClose={closeModal}
          onSave={handleSave}
          onChange={handleChange}
          token = {token}
        />
      )}
    </>
  );
}
