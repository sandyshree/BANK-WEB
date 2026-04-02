import React from "react";
import Online from './Images/online.png';
import Loan from './Images/loan.png';
import Save from './Images/save.png';
import ATM from './Images/atm.png';
import Bank from './Images/bank.png';
import Final from './Images/dep.jpg';


function Services(){
    return(
    <div className="Thrd">
       <div className="sec">
            <h2>Services</h2>

        </div>
    <div className="d1" tabIndex="0">
        <div className="d2">
          <img src={Save} alt="Save"></img>
          <h3>Saving Money</h3>
        </div>
        <div className="d2">
            <img src={Bank} alt="Bank"></img>
        <h3>Current Account</h3>
        </div>
        <div className="d2">
            <img src={Final} alt="Final"></img>
            <h3>Final Desposit</h3>
        </div>
        </div>
        <div className="d3">
        <div className="d2">
            <img src={Loan} alt="Loan"></img>
            <h3>Loan Services</h3>
        </div>
        <div className="d2">
            <img src={Online} alt="Onine"></img>
            <h3>Online Transfer</h3>
        </div>
        <div className="d2">
            <img src={ATM} alt="ATM"></img>
            <h3>ATM Services</h3>
        </div>
        </div>
    
    <div>

    </div>
    </div>
    )
}

export default Services;