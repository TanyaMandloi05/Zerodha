import React from "react";

function CreateTicket() {
  return (
    <>
      <div className="container mb-5">
        <h4 className="text-muted ps-md-5 mt-5" style={{marginLeft: "7rem"}}>
          To create a ticket, select a relevant topic
        </h4>
        <div className="row d-flex justify-content-center mt-5 ">
          {/* Account Opening Section */}
          <div className="col-3">
            <a href="" className="text-decoration-none d-block text-dark mt-2">Account Opening</a>
            <a href="" className="text-decoration-none d-block mt-2">Resident individual</a>
            <a href="" className="text-decoration-none d-block mt-2">Minor</a>
            <a href="" className="text-decoration-none d-block mt-2">Non Resident Indian (NRI)</a>
            <a href="" className="text-decoration-none d-block mt-2">Company, Partnership, HUF and LLP</a>
            <a href="" className="text-decoration-none d-block mt-2">Glossary</a>
          </div>

          {/* Your Zerodha Account Section */}
          <div className="col-3">
            <a href="" className="text-decoration-none d-block text-dark mt-2">Your Zerodha Account</a>
            <a href="" className="text-decoration-none d-block mt-2">Your Profile</a>
            <a href="" className="text-decoration-none d-block mt-2">Account modification</a>
            <a href="" className="text-decoration-none d-block mt-2">Client Master Report (CMR) and Depository Participant (DP)</a>
            <a href="" className="text-decoration-none d-block mt-2">Nomination</a>
            <a href="" className="text-decoration-none d-block mt-2">Transfer and conversion of securities</a>
            <a href="" className="text-decoration-none d-block mt-2">IPO</a>
          </div>

          {/* Kite Section */}
          <div className="col-3">
            <a href="" className="text-decoration-none d-block text-dark mt-2">Kite</a>
            <a href="" className="text-decoration-none d-block mt-2">Trading FAQs</a>
            <a href="" className="text-decoration-none d-block mt-2">Margin Trading Facility (MTF) and Margins</a>
            <a href="" className="text-decoration-none d-block mt-2">Charts and orders</a>
            <a href="" className="text-decoration-none d-block mt-2">Alerts and Nudges</a>
            <a href="" className="text-decoration-none d-block mt-2">General</a>
          </div>

          
        </div>

        <div className="row d-flex justify-content-center mt-4">
        <div className="col-3">
            <a href="" className="text-decoration-none d-block text-dark mt-2">Funds</a>
            <a href="" className="text-decoration-none d-block mt-2">Add money</a>
            <a href="" className="text-decoration-none d-block mt-2">Withdraw money</a>
            <a href="" className="text-decoration-none d-block mt-2">Add bank accounts</a>
            <a href="" className="text-decoration-none d-block mt-2">eMandates</a>
          </div>

          {/* Console Section */}
          <div className="col-3">
            <a href="" className="text-decoration-none d-block text-dark mt-2">Console</a>
            <a href="" className="text-decoration-none d-block mt-2">Portfolio</a>
            <a href="" className="text-decoration-none d-block mt-2">Corporate actions</a>
            <a href="" className="text-decoration-none d-block mt-2">Funds statement</a>
            <a href="" className="text-decoration-none d-block mt-2">Reports</a>
            <a href="" className="text-decoration-none d-block mt-2">Profile</a>
            <a href="" className="text-decoration-none d-block mt-2">Segments</a>
          </div>

          {/* Coin Section */}
          <div className="col-3">
            <a href="" className="text-decoration-none d-block text-dark mt-2">Coin</a>
            <a href="" className="text-decoration-none d-block mt-2">Understanding mutual funds and Coin</a>
            <a href="" className="text-decoration-none d-block mt-2">Coin app</a>
            <a href="" className="text-decoration-none d-block mt-2">Coin web</a>
            <a href="" className="text-decoration-none d-block mt-2">Transactions and reports</a>
            <a href="" className="text-decoration-none d-block mt-2">National Pension Scheme (NPS)</a>
          </div>
        </div>
      </div>
    </>
  );
}

export default CreateTicket;
