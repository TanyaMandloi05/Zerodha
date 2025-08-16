import React from "react";
import "./Team.css";
function Team() {
  return (
    <>
      <div className="container">
        <div className="row text-center pb-5 fs-5 ">
          <h1>People</h1>
        </div>
      </div>
      <div className="row fs-5 mb-5">
        <div className="col-md-4 col-12 Hero offset-md-2 text-center">
          <img src="media\images\nithinKamath.jpg" alt="" className="Team " />
          <h5 className="mt-3 ">Nithin Kamath</h5>
          <p className="mt-3 mb-5 text-muted">Founder, CEO</p>
        </div>
        <div className="col-md-4 col-12 Hero">
          <p>
            Nithin bootstrapped and founded Zerodha in 2010 to overcome the
            hurdles he faced during his decade long stint as a trader. Today,
            Zerodha has changed the landscape of the Indian broking industry.
          </p>
          <p>
            He is a member of the SEBI Secondary Market Advisory Committee
            (SMAC) and the Market Data Advisory Committee (MDAC).
          </p>
          <p>Playing basketball is his zen.</p>
          <p>
          Connect on &nbsp;
          <a href="" className="text-decoration-none">
            Homepage
          </a>{" "}
          /{" "}
          <a href="" className="text-decoration-none">
            TradingQnA{" "}
          </a>
          /{" "}
          <a href="" className="text-decoration-none">
            Twitter
          </a>
          </p>
        </div>
      </div>
    </>
  );
}

export default Team;
