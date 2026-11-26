import "../styles/Banner.css";
import logo from "../assets/logo.png";

const Banner = () => {
  const title = <h1>🌿 La maison jungle</h1>;
  return (
    <div className="banner">
      <img src={logo} alt="logo la maison jungle" className="banner-logo" />
      <h1 className="banner-title">{title}</h1>
    </div>
  );
};

export default Banner;
