import React from "react";

function RightSection({ imgUrl, productName, productDes, LearnMore }) {
  return (
    <>
      <div className="container">
        <div className="row d-flex flex-wrap">
          <div className="col-md-4 offset-md-1 mt-5 pt-5">
            <h1 className="mt-5">{productName}</h1>
            <p>{productDes}</p>
            <a href={LearnMore}>
              Learn More<i class="fa-solid fa-arrow-right ms-2"></i>
            </a>
          </div>
          <div className="col-md-4 offset-md-1 leftSection d-md-flex justify-content-center ps-5">
            <img src={imgUrl} alt="" />
          </div>
        </div>
      </div>
    </>
  );
}

export default RightSection;
