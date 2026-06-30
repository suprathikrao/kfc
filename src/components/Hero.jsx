import React from "react";
import swiggy from "../images/swiggy.webp";
import zomato from "../images/zomato.webp";
import kfc from "../images/kfc_png.webp";

const Hero = () => {
  const openKFC = () => {
    window.open("https://online.kfc.co.in/", "_blank");
  };

  const openMenu = () => {
    window.open("https://online.kfc.co.in/menu", "_blank");
  };

  const openSwiggy = () => {
    window.open("https://www.swiggy.com/", "_blank");
  };

  const openZomato = () => {
    window.open("https://www.zomato.com/", "_blank");
  };

  return (
    <section className="hero">
      <div className="left">
        <h1 className="title">TASTE THE BEST KFC CHICKEN</h1>

        <p>
          Enjoy crispy fried chicken, burgers, wraps, buckets, and more from
          KFC.
        </p>

        <div className="btns">
          <button className="btn1" onClick={openKFC}>
            ORDER NOW
          </button>

          <button className="btn2" onClick={openMenu}>
            VIEW MENU
          </button>
        </div>

        <div className="social">
          <span>ALSO AVAILABLE ON</span>

          <div className="social-icons">
            <img
              src={swiggy}
              alt="Swiggy"
              onClick={openSwiggy}
              style={{ cursor: "pointer" }}
            />

            <img
              src={zomato}
              alt="Zomato"
              onClick={openZomato}
              style={{ cursor: "pointer" }}
            />
          </div>
        </div>
      </div>

      <div className="right">
        <img src={kfc} alt="KFC Chicken" />
      </div>
    </section>
  );
};

export default Hero;