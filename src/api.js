import axios from "axios";

const API_URL = "http://192.168.60.77:7110/api/Products";

// Kullanıcı giriş yapar ve JWT token alır
export async function jwtLogin(username, password) {
  try {
    const response = await axios.post(
      `${API_URL}/JwtLogin`,
      { username, password }, // Body
      { headers: { "Content-Type": "application/json" } }
    );
    
    // Status kodu 200 değilse hata fırlat
    if (response.status !== 200) {
      throw new Error(response.headers);
    }

    return response.data; // Axios'ta data zaten parse edilmiş geliyor.
  } catch (error) {
    
    throw new Error(error.response?.data || "Giriş başarısız");
  }
}

// JWT ile korumalı ürün listesi çeker
export async function getJwtProducts(token) {
  try {
    const response = await axios.get(`${API_URL}/JwtGetProducts`, {
      headers: { Authorization: `Bearer ${token}`,"Content-Type":"application/json" },
    });

    if (response.status !== 200) {
      throw new Error("Ürünler alınamadı");
    }

    return response.data;
  } catch (error) {
    throw new Error(error.response?.data || "Ürünler alınamadıııııı");
  }
}
