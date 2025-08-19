import React from "react";
import "./UpdateModal.css"; // CSS'i ayrı da tutabilirsin
import {JwtUpdateInsert} from "../api.js";
import logouticon from "../assets/sarikolilogo.png"


export default function UpdateModal({ product, onClose, onSave, onChange,token }) {
  if (!product) return null;



  async function handleUpdate(){
    try {

    
      await JwtUpdateInsert(token, product); // product da gönderilmeli
      onSave(); // parent’a haber ver
      onClose();
    } catch (err) {
      alert("Güncelleme başarısız: " + err.message);
    }
    
  }

  return (
    <div className="modal-overlay">
        
      <div className="modal-content">
        <img src={logouticon} alt = "çıkış icon" className="logout-icon color-shift" />
        <h2>Ürün Güncelle</h2>

        <label>Stok Sayısı</label>
        <input
          type="number"
          name="stokSayisi"
          value={product.stokSayisi}
          onChange={onChange}
        />

        <label>Son Tüketim Tarihi</label>
        <input
          type="datetime-local"
          name="sonTuketimTarihi"
          value={product.sonTuketimTarihi}
          onChange={onChange}
        />

        <label>Kayıt Tarihi</label>
        <input
          type="datetime-local"
          name="kayitTarihi"
          value={product.kayitTarihi}
          onChange={onChange}
        />

        <label>Ürün Kodu</label>
        <input
          type="text"
          name="urunKodu"
          value={product.urunKodu}
          onChange={onChange}
        />

        <label>Ürün Adı ID</label>
        <input
          type="number"
          name="urunAdiID"
          value={product.urunAdiID}
          onChange={onChange}
        />
        <label>Resim</label>
        <input
        type="file"
        accept="image/*"
        onChange={async (e) => {
            const file = e.target.files[0];
            if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                onChange({ target: { name: "resim", value: reader.result.split(",")[1] } });
            };
            reader.readAsDataURL(file);
            }
        }}
        />


        <div className="modal-buttons">
          <button onClick={handleUpdate}>Güncelle</button>
          <button onClick={onClose}>İptal</button>
        </div>
      </div>
    </div>
  );
}
