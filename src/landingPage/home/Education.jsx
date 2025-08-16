import React from "react";
import "./Education.css"

function Education() {
  return (
    <>
      <div className="container p-md-5">
        <div className="row">
          <div className="col-md-6 col-12">
            <img src="media\images\index-education.svg" alt="" className="education"/>
          </div>

          <div className="col-md-6 col-12 p-md-5">
            <h2 className="mb-4">Free and open market education</h2>
            <p className="mb-4">
              Varsity, the largest online stock market education book in the
              world covering everything from the basics to advanced trading.
            </p>
            <a href="#" className=" text-decoration-none mb-5">
              Varsity <i class="fa-solid fa-arrow-right"></i>
            </a>

            <p className="mt-4">
              TradingQ&A, the most active trading and investment community in
              India for all your market related queries.
            </p>
            <a href="#" className=" text-decoration-none ">
              TradingQ&A <i class="fa-solid fa-arrow-right"></i>
            </a>
            
          </div>
        </div>
      </div>
    </>
  );
}

export default Education;
