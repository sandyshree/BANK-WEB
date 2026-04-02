import React from "react";
import Cust from './Images/male.png';
import Seven from './Images/seven.png';
import Bran from './Images/branche.png';

function About(){
    return(
    <div className="second">
        <div className="sec">
            <h2>About Bank</h2>

        </div>
        <div className="sec1">
            <h2>Our Mission & Vission</h2>
            <ul>
                <li>To become a trusted digital banking partner by providing secure, simple, and customer-friendly banking solutions that make managing money easy for everyone.</li>
                <li>Our mission is to deliver reliable and innovative banking services through user-friendly digital platforms, ensuring safety, transparency, and excellent customer support at every step.</li>
            </ul>
        </div>
        <div className="sec2">
            <h2>Why choose Us?</h2>
            <ul>
            <li>Secure Banking
We use strong security measures to keep your data and transactions safe.</li>
<li>Easy to Use
Our website is simple and user-friendly, making banking easy for everyone.</li>
<li>24/7 Support
Our customer support team is available anytime to help you.</li>
</ul>
        </div>
        <div className="sec3">
            <h2>Trusted By 15,000+ Customers</h2>
            <div className="sec-sub">
                <div className="sec4">
                    <img src={Cust} alt="Cust"></img>
                    <h3>15+ Years Experience</h3>
                </div>
                <div className="sec4">
                    <img src={Bran} alt="Bran"></img>
                    <h3>100 - Branches</h3>
                </div>
                <div className="sec4">
                    <img src={Seven} alt="Seven"></img>
                    <h3>24/7 Services</h3>
                </div>
            </div>
        </div>
        
    </div>
    )
}

export default About;    
