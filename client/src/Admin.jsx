import React, { useState } from "react";
import Axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import Use from './Images/user.png';
import Adm from './Images/admin.png';       

function Admin(){
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    const adminLogin = (e) => {
        e.preventDefault();

        Axios.post("http://127.0.0.1:8001/adminlogin", {
            username,
            password
        }).then((res)=>{
            if(res.data === "success"){
                navigate("/admindashboard");
            } else {
                alert("Invalid Admin Credentials");
            }
        });
    };

    return(
        <div className="second">
            <div className="secc">
                <h2>Admin Login</h2>
                <nav>
                    <Link to="/">LOGOUT</Link>
                </nav>
            </div>
                
            <form className='login-form' >
                <div className='multiple'>
                    <img src={Use} alt='Use' />
                    <Link to="/login">User Login</Link>

                    <img src={Adm} alt='Adm' />
                    <Link to="/admin">Admin Login</Link>
                </div>

                <input 
                    placeholder="Admin Username"
                    onChange={(e)=>setUsername(e.target.value)} 
                /><br/><br/>

                <input 
                    type="password" 
                    placeholder="Password"
                    onChange={(e)=>setPassword(e.target.value)} 
                /><br/><br/>

                <button className="btn" onClick={adminLogin}>
                    Login
                </button>
            </form>
        </div>
    );
}

export default Admin;
