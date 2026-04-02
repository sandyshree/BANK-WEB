import React from 'react';
import {useState} from 'react';
import Use from './Images/user.png';
import Adm from './Images/admin.png';
import Axios from "axios";
import {useNavigate} from 'react-router-dom';

 function Login(){
    const[username,setUserName]=useState("");
    const[password,setPassword]=useState("");
    const navigate = useNavigate();


const handleLogin = (e) => {
   e.preventDefault();
    Axios.post("http://127.0.0.1:8001/login", {
   username,
   password
}).then((res)=>{
   if(res.data.status === "success"){

      localStorage.setItem("userId", res.data.user._id);
       localStorage.setItem("accountNumber", res.data.user.accountNumber);

      navigate("/userdashboard");
   }
});
};
        return(
        <div className="second">
        <div className="secc">
            <h2>User Login</h2>
            <nav>
                <a href='/register'>REGISTER</a>
                <a href='/'>LOGOUT</a>
            </nav>
            

        </div>
        
        <form className='login-form' onSubmit={handleLogin}>

            <div className='multiple'>

            <img src={Use} alt='Use'></img><a href='/login'>User Login</a>
            <img src={Adm} alt='Adm'></img><a href='/admin'>Admin Login</a>
            </div>
            <input type="text" placeholder='Username' onChange={(event)=>setUserName(event.target.value)} /><br></br><br></br>
            <input type="password" placeholder='Password' onChange={(event)=>setPassword(event.target.value)} /><br></br><br></br>
            <button className="btn" type="submit">Login</button><br></br><br></br>
            <p>Don't you have an account?<a href='/register'>Register Page</a></p>
        </form>
        </div>
        
    )
}
export default Login;