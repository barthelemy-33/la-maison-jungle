import { useState } from "react";
import "../styles/Footer.css";

const Footer = () => {
  const [inputValue, setInputValue] = useState("");
  const handleInputChange = (e) => {
    setInputValue(e.target.value);
  };
  const handleBlur = () => {
    if (inputValue.includes("@")) {
      alert("Attention, il n'y a pas d'@, ceci n'est pas une adresse valide.");
    }
  };

  return (
    <footer className="lmj-footer">
      <div className="lmj-footer-elem">
        Pour les passionné·e·s de plantes 🌿🌱🌵
      </div>
      <div className="lmj-footer-elem">Laissez-nous votre mail :</div>
      <input
        value={inputValue}
        type="text"
        placeholder="Entrez votre mail"
        onChange={handleInputChange}
        onBlur={handleBlur}
      />
    </footer>
  );
};

export default Footer;
