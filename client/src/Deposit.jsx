import React, { useState } from "react";
import Axios from "axios";

function Deposit(){

    const [deposit, setDeposit] = useState("");

    const handleDeposit = () => {

        Axios.post("http://127.0.0.1:8001/deposit", {
            amount: Number(deposit),   // 🔥 correct
            userId: localStorage.getItem("userId")
        })
        .then((res) => {
            alert(res.data);
        })
        .catch((err) => {
            console.log(err);
            alert("Error in deposit");
        });
    };

    return(
        <div className="deps">

           <div className="secc">
                <h2>Deposit</h2>
                <nav>
                    <a href='/userdashboard'>LOGOUT</a>
                </nav>
            </div>
            <div className="dep">
                <h2>Deposit Money</h2>
                <form>
            <input 
                type='number' 
                placeholder="Enter your amount"
                onChange={(e)=>setDeposit(e.target.value)}   // ✅ correct
            /><br></br><br></br>

            <button onClick={handleDeposit}>
                Deposit
            </button>
            </form>
            </div>
        </div>
    );
}

export default Deposit;