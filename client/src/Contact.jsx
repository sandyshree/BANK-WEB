import React from "react";

function Contact(){
    return(
    <div className="four">
        <div className="s4">
           <h2>Contact Us</h2>
           <form action="" className="contact-form">
            <input type="text" placeholder="Your Name" /><br></br><br></br>
            <input type="text" placeholder="Yourr Email" /><br></br><br></br>
            <input type="text" placeholder="Your Message" /><br></br><br></br>
            <textarea text="text" placeholder="Send Message" name="message" id=""></textarea><br></br><br></br>
            <button>Send Message</button>
           </form>
           <div className="s5"> 
            <div className="s6">
                <h3>Our Address</h3>
                <p><i class="fa fa-map-marker" aria-hidden="true"></i>2nd Street,Vellore old bustand</p>
                <p ><i class="fa fa-phone" aria-hidden="true"></i>Call: 123-456-789</p>
                <p><i class="fa fa-envelope" aria-hidden="true"></i>
Email: info@mybank.com</p>
            </div>
            <div>
               <div class="mapouter">
                <iframe class="gmap_iframe" frameborder="0" scrolling="no" marginheight="0" marginwidth="0" src="https://maps.google.com/maps?width=600&amp;height=400&amp;hl=en&amp;q=vellore old bustand&amp;t=&amp;z=14&amp;ie=UTF8&amp;iwloc=B&amp;output=embed" title="some"></iframe>
                </div>
            </div>
           </div>
        </div>
    </div>
    )
}

export default Contact;