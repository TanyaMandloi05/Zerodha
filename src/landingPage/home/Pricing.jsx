import React from "react";

function Pricing() {
  return (
    <>
      <div className="container mt-5 d-flex flex-lg-row flex-column">
        <div className="row">
          <div className="col-md-4 offset-md-1 p-md-5 col-12">
            <h1 className="mb-3">Unbeatable pricing</h1>
            <p>
              We pioneered the concept of discount broking and price
              transparency in India. Flat fees and no hidden charges.
            </p>
            <a href="#" className="text-decoration-none">
              See pricing <i class="fa-solid fa-arrow-right"></i>
            </a>
          </div>
          <div className="col-md-6 p-md-5  col-12">
            <div className="row p-3">
              <div className="d-flex align-items-md-center flex-md-row flex-column">
                <img
                  src="media\images\pricing-eq.svg"
                  style={{ width: "7rem" }}
                />
                <p style={{ fontSize: "0.6rem" }} className="mt-4">
                  Free account opening
                </p>

                <img
                  src="media\images\pricing-eq (1).svg"
                  style={{ width: "7rem" }}
                />
                <p style={{ fontSize: "0.6rem" }} className="mt-4">
                  {" "}
                  Free equity delivery and direct mutual funds
                </p>

                <img
                  src="media\images\other-trades.svg"
                  style={{ width: "7rem" }}
                  className="ms-2"
                />
                <p style={{ fontSize: "0.6rem" }} className="mt-4">
                  Intraday and F&O
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Pricing;
