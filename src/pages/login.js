import React, { useState } from "react"; // State kullanılacaksa { useState } tanımlaması yapıyoruz.
import { jwtLogin } from "../api";
import "./login.css";
import Navbar from "../components/navbar.js"; // navbar.js içerisinden Navbar()'ı al demek.
import "../components/navbar.css"; 



// export bir dosyayı dışa açmaya yarar. export ile dışa açılır import ile istenilen dosyada kullanılabilir.
export default function Login( props ) { // {setToken} şeklinde parametre vermek yerine props kullanıp props.setToken() ile de aynı işlemi yapabiliriz çünkü aslında {setToken}, props.setToken() yazmayıp işi kısaltmak için yapılmış bir tanımlama.
   
  const usernameState = useState(""); // useState aslında iki elemanlı bir dizi döner ve biz istersek stateleri bu şekilde de tanımlayabiliriz. 
  const username = usernameState[0];
  const setUsername = usernameState[1];

  const [password, setPassword] = useState(""); // useState ile inputla alınan değeri (value) buraya bağlamış oluyoruz.
  const [errorMsg, setErrorMsg] = useState(""); // Pop-up mesaj
  
  const handleLogin = async () => {
    try {
      const data = await jwtLogin(username, password);

      //token'ı local storage da tutmamızın sebebi sayfa yenilensede veya tarayıcı kapatılıp açılsa bile token bilgisinin kaybolmamasını sağlamak.
      localStorage.setItem("token", data.accessToken); // gelen json içerisinde accessToken adında bir prop olduğunu söylüyoruz js te tip güvenliği olmadığı için compiletime da hata vermiyor. Gerçekten yoksa undefined dönüyor.
      props.setToken(data.accessToken); // bununla App.jsin token stateini değiştirmiş oluyoruz ve buradaki state değişince React otomatik olarak App.js Componentini render eder(çalıştırır).
      
    } catch (err) {

       const message = err.response?.data 
                    ? (typeof err.response.data === "string" 
                        ? err.response.data 
                        : JSON.stringify(err.response.data)) 
                    : err.message || "Giriş başarısız";

      setErrorMsg(message); // Hatalı giriş mesajını göster
      // 3 saniye sonra otomatik kaybolsun
      setTimeout(() => setErrorMsg(""), 3000);
    }
  };

  return (

   <>
    
   
    <Navbar/>
    <div className="login-container">
      <div className="login-box">
        <h2>Giriş Yap</h2>
        <input
          type="text"
          placeholder="Kullanıcı Adı"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="login-input"
        />
        <input
          type="password"
          placeholder="Şifre"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="login-input"
        />
        <button onClick={handleLogin} className="login-button">Giriş</button>
      </div>

      {/* Hata Pop-up */}
      {errorMsg && <div className="login-error-toast">{errorMsg}</div>}
    </div>
    </>
  );
}
