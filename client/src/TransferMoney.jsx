import React, { useState } from "react";
import Axios from "axios";

function TransferMoney() {

    const [accountNumber, setAccountNumber] = useState("");
    const [amount, setAmount] = useState("");

    const handleTransfer = () => {

        const userId = localStorage.getItem("userId");

        Axios.post("http://127.0.0.1:8001/transfer", {
            fromId: userId,
            toAccountNumber: accountNumber,
            amount: Number(amount)
        })
        .then((res) => {
            alert(res.data);
        });
    };

    return (
        <div >
            <div className="secc">
                <h2>Transfer Money</h2>
                <nav>
                    <a href='/userdashboard'>LOGOUT</a>
                </nav>
            </div>
            <div className="trans">
            <form>
            <input
                placeholder="Receiver Account Number"
                onChange={(e) => setAccountNumber(e.target.value)}
            />

            <input
                type="number"
                placeholder="Amount"
                onChange={(e) => setAmount(e.target.value)}
            /><br/><br/>

            <button onClick={handleTransfer}>
                Send Money
            </button>
            </form>
            </div>
        </div>
    );
}

export default TransferMoney;