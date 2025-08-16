import React from "react";
import "./Hero.css";

function Hero() {
  return (
    <div className="container p-5">
      <div className="row text-center">
        <img src="media/images/homeHero.png" alt="" />
        <h1 className="mt-5">Invest in everything</h1>
        <p>
          Online platform to invest in stocks, derivatives, mutual funds, ETFs,
          bonds, and more.
        </p>
        <div className="col-12">
          <button className="btn btn-primary fs-lg-5 mb-5 p-2 mx-auto d-block">
            Sign up for free
          </button>
        </div>
      </div>
    </div>
  );
}

export default Hero;
