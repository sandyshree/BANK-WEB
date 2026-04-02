import React, { useEffect, useState } from "react";
import Axios from "axios";

function ViewTransaction(){

    const [transactions, setTransactions] = useState([]);

    useEffect(() => {

        const accountNumber = localStorage.getItem("accountNumber");
        console.log("Account Number:", accountNumber);

        // ❗ check
        if(!accountNumber){
            alert("Account number not found. Please login again.");
            return;
        }

        Axios.get(`http://127.0.0.1:8001/transactions/${accountNumber}`)
        .then((res) => {
            console.log("DATA:", res.data);
            setTransactions(res.data);
        })
        .catch((err) => {
            console.log(err);
            alert("Error fetching transactions");
        });

    }, []);

    return(
        <div className="viewtrans">
            <div className="secc"> 
            <h2>Transaction History</h2>
             <nav>
                    <a href='/userdashboard'>LOGOUT</a>
                </nav>
            </div>
            {transactions.length === 0 ? (
                <p>No transactions found</p>  // 🔥 empty UI
            ) : (
                <div className="tb">
                <table border="1" >
                    <thead>
                        <tr>
                            <th>From</th>
                            <th>To</th>
                            <th>Amount</th>
                            <th>Type</th>
                            <th>Date</th>
                        </tr>
                    </thead>

                    <tbody>
                        {transactions.map((t, index) => (
                            <tr key={index}>
                                <td>{t.fromAccount}</td>
                                <td>{t.toAccount}</td>
                                <td>{t.amount}</td>
                                <td>{t.type}</td>
                                <td>{new Date(t.date).toLocaleString()}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                </div>
            )}
            
        </div>
    );
}

export default ViewTransaction;