import React from 'react';

function Hero() {
    return ( 
        <>
        <div className="container text-center p-md-5">
            <div className="row  mt-5 p-md-5">
            <h1>Charges</h1>
            <p className='fs-5 text-muted'>List of all charges and taxes</p>
            </div>
            <div className="row d-flex justify-content-center p-md-5 flex-wrap">
                <div className="col-md-3 col-12 ">
                    <img src="media\images\pricing-eq (1).svg" alt="" />
                    <h4>Free equity delivery</h4>
                    <p className='text-muted'>All equity delivery investments (NSE, BSE), are absolutely free — ₹ 0 brokerage.</p>
                </div>
                <div className="col-md-3 col-12 ms-md-5">
                    <img src="media\images\other-trades.svg" alt="" />
                    <h4>Intraday and F&O trades</h4>
                    <p className='text-muted'>Flat ₹ 20 or 0.03% (whichever is lower) per executed order on intraday trades across equity, currency, and commodity trades. Flat ₹20 on all option trades.</p>
                </div>
                <div className="col-md-3 col-12 ms-md-5">
                <img src="media\images\pricing-eq (1).svg" alt="" />
                <h4>Free direct MF</h4>
                <p className='text-muted'>All direct mutual fund investments are absolutely free — ₹ 0 commissions & DP charges.</p>
                </div>
        </div>
        </div>
        </>
     );
}

export default Hero;