import React from "react";

function Universe() {
  return (
    <>
      <div className="container mb-5">
        <div className="row  mt-5 mb-5">
          <h1 className="text-center">The Zerodha Universe</h1>
          <p className="mt-3 text-center">
            Extend your trading and investment experience even further with our
            partner platforms
          </p>
          <div className="row d-flex justify-content-center mt-5 flex-wrap">
            <div className="col-md-3 col-12">
              <img
                src="media\images\zerodhaFundhouse.png"
                alt=""
                style={{ width: "12.375rem" }}
                className="mt-2"
              />
              <p className="mt-4" style={{fontSize:"0.8rem"}}>
                hat is creating simple and transparent index funds to help you
                save for your goals.
              </p>
            </div>
            <div className="col-md-3 ms-5 col-12">
              <img
                src="media\images\sensibullLogo.svg"
                alt=""
                style={{ width: "12.375rem" }}
                className="mt-2"
              />
              <p className="mt-4" style={{fontSize:"0.8rem"}}>
                Options trading platform that lets you create strategies,
                analyze positions, and examine data points like open interest,
                FII/DII, and more.
              </p>
            </div>
            <div className="col-md-3 ms-5 col-12">
              <img
                src="media\images\tijori.svg"
                alt=""
                style={{ width: "8rem" }}
                className="mt-2"
              />
              <p className="mt-4" style={{fontSize:"0.8rem"}}>
                Investment research platform that offers detailed insights on
                stocks, sectors, supply chains, and more.
              </p>
            </div>
          </div>
          <div className="row mt-5 d-flex justify-content-center flex-wrap">
            <div className="col-md-3 col-12 ">
              <img
                src="media\images\streakLogo.png"
                alt=""
                style={{ width: "12.375rem" }}
              />
              <p className="mt-4" style={{fontSize:"0.8rem"}}>
                Systematic trading platform that allows you to create and
                backtest strategies without coding.
              </p>
            </div>
            <div className="col-md-3 ms-5 col-12">
              <img
                src="media\images\smallcaseLogo.png"
                alt=""
                style={{ width: "12.375rem" }}
                className="mt-2"
              />
              <p className="mt-4" style={{fontSize:"0.8rem"}}>
                Thematic investing platform that helps you invest in diversified
                baskets of stocks on ETFs.
              </p>
            </div>
            <div className="col-md-3 ms-5 col-12">
              <img
                src="media\images\dittoLogo.png"
                alt=""
                style={{ width: "8rem" }}
              />
              <p className="mt-4" style={{fontSize:"0.8rem"}}>
                Personalized advice on life and health insurance. No spam and no
                mis-selling.
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Universe;
