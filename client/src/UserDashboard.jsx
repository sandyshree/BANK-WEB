import React, { useEffect, useState } from "react";
import Axios from "axios";
import { useNavigate } from "react-router-dom";

function UserDashboard(){

    const [userData, setUserData] = useState({});
    const navigate = useNavigate();

    useEffect(()=>{

        const userId = localStorage.getItem("userId");

        if(userId){
            Axios.get(`http://127.0.0.1:8001/user/${userId}`)
            .then((res)=>{
                console.log("FULL RESPONSE:", res.data); 

                setUserData(res.data);

                // 🔥 IMPORTANT FIX (ADD THIS)
                localStorage.setItem("accountNumber", res.data.accountNumber);
            });
        }

    },[]);

    return(
        <div className="second">

            <div className="secc">
                <h2>User Dashboard</h2>
                <nav>
                    <a href='/'>LOGOUT</a>
                </nav>
            </div>
        
            <div className="user">
                <h2>Welcome ,{userData.fullname} !</h2>

                <div className="acc">
                    <h4>Account Number: {userData.accountNumber}</h4>
                </div>

                <div className="det">
                    <h4>Account Details</h4>

                    <div className="det1">
                        <div className="det2">
                            <p>Username: {userData.username}</p>
                            <p>Account Type: {userData.accounttype}</p>
                            <p>Branch: {userData.branch}</p>
                        </div>

                        <div className="det2">
                            <p>Balance: {userData.initialAmount}</p>
                            <p>Location: {userData.location}</p>
                        </div>
                    </div>

                    <div className="det3">
                        <button onClick={() => navigate("/view-transaction")}>
                            View Transaction
                        </button>

                        <button onClick={() => navigate("/deposit")}>
                            Deposit
                        </button>
                        
                        <button onClick={() => navigate("/transfer")}>
                            Transfer Money
                        </button>
                    </div>
                </div>
            </div>
<div className="fot"> 
    <p ><i class="fa fa-envelope" aria-hidden="true"></i> {userData.email}</p> 
        <p><i class="fa fa-phone" aria-hidden="true"></i> {userData.mobile}</p> 
        <p><i class="fa fa-location-arrow" aria-hidden="true"></i> {userData.location}</p>

        </div>
        </div>
    );
}

export default UserDashboard;