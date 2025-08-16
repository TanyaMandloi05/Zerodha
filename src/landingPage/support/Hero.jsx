import React from "react";
import "./Hero.css";

function Hero() {
  return (
    <>
      <div className="container-fluid d-flex align-items-center " id="support">
        <div className="row d-flex justify-content-center flex-wrap align-items-center">
          <div className="col-md-5">
            <a href="" className="text-decoration-none text-white fs-5 fw-bold">
              Support Portal
            </a>
            <p className="mt-5 fs-4 text-white">Search for an answer or browse help topics to create a ticket</p>
            <nav class="navbar navbar-light bg-light">
              <div class="container-fluid">
                <form class="d-flex">
                  <input
                    class="form-control"
                    type="search"
                    aria-label="Search"
                    placeholder="How do i activate F&O why is my order getting rejected"
                    
                  />
                </form>
              </div>
            </nav>
            <div className="mt-4">
            <a href="" className="text-white fs-5">Track account opening</a>
            <a href="" className="text-white ms-3 fs-5"> Track segment activation</a>
            <a href="" className="text-white ms-3 fs-5"> Intraday margins</a>
            <a href="" className="text-white ms-3 fs-5">Kite user manual</a>
            </div>
          </div>
          <div className="col-md-5 ms-5">
            <div className="text-end">
            <a href="" className="text-white">Track tickets</a>
            </div>
            <p className="mb-5 fs-4 text-white mt-5">Featured</p>
            <a href="" className="text-white fs-5">Change in expiry day of NSE derivative contracts from April 04, 2025 [Withheld]</a> <br /> <br />
            <a href="" className="text-white fs-5"> 
            Change in mutual fund settlement cycle due to settlement holiday on account of Annual Bank closing (April 01, 2025)</a>
          </div>
        </div>
      </div>
    </>
  );
}

export default Hero;
