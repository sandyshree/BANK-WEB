import React from "react";
import My from './Images/main.jpg';
import Online from './Images/online.png';
import Supp from './Images/24.png';
import Ban from './Images/ban.jpg' ;
import Secure from './Images/secure.png';


function Home(){

    

    return(
    <div className="head">
        <div class="he1">
  <img src={My} alt={My}/>

  <h1>Safe and Secure Online Banking</h1>
  <p>Manage your finances anytime, anywhere</p>
  <a href="/login">Get Started</a>
</div>
        <div className="head1">
            <h1>Our Features</h1>
            <div className="subhead1">
            <div className="subhead" tabIndex="0">
                <img src={Online} alt="Onine"></img>
                <h4>Online Banking</h4>
                <p>Easy and convenient banking from home.</p>
            </div>
            <div className="subhead">
                <img src={Secure} alt="Secure"></img>
                <h4>Secure Transactions</h4>
                <p>your data is protected with top security.</p>
            </div>
            <div className="subhead">
                <img src={Supp} alt="Supp"></img>
                <h4>24/7 Support</h4>
                <p>we are here for you anytime.</p>
            </div>
            </div>
        </div>
        <div className="head2">
        <img src={Ban} alt="Ban" />

  <div className="hea">
    <div className="sub1">
        
      <h5><i class="fa fa-map-marker" aria-hidden="true"></i>No:2nd Bank Str,City.</h5>
    </div>

    <div className="sub1">
      <h5><i class="fa fa-phone" aria-hidden="true"></i>Call Us: +91 1234567890</h5>
    </div>

    <div className="sub1">
      
        <i class="fa fa-facebook-official" aria-hidden="true"></i>
        <i class="fa fa-instagram" aria-hidden="true"></i>
        <i class="fa fa-youtube-play" aria-hidden="true"></i>
    </div>
  </div>
</div>

    </div>
    )
}

export default Home;    
