import React from "react";
import "./LeftSection.css";

function LeftSection({ imgUrl, productName, productDes, TryDemo, LearnMore, GooglePlay, AppStore }) {
  return (
    <>
      <div className="container">
        <div className="row">
          <div className="col-md-4 offset-md-1 leftSection d-md-flex justify-content-center mb-5">
            <img src={imgUrl} alt="" />
          </div>
          <div className="col-md-4 offset-md-2">
            <h1 className="mt-5">{productName}</h1>
            <p>{productDes}</p>
            <div className="mt-4">
            <a href={TryDemo} >Try demo<i class="fa-solid fa-arrow-right ms-2"></i></a>
            <a href={LearnMore} className="ms-5 ps-5">Learn More<i class="fa-solid fa-arrow-right ms-2"></i></a>
            </div>
            <div className="mt-4 ">
            <a href="" ><img src={GooglePlay} alt="" /></a>
            <a href="" className="ms-5"><img src={AppStore} alt="" /></a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default LeftSection;
