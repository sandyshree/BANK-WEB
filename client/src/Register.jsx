import React, { useState } from "react";
import Axios from 'axios';
import { useNavigate } from "react-router-dom";


function Register(){
    const[fullname,setFullName]=useState("");
    const[username,setUserName]=useState("");
    const[email,setEmail]=useState("");
    const[mobile,setMobile]=useState(0);
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const[accountNumber,setAccountNumber]=useState(0);
   const[branch,setBranch]=useState("");
   const[location,setLocation]=useState("");
    const[accounttype,setAccountType]=useState("");
    const[initialAmount,setInitialAmount]=useState(0);

      const navigate = useNavigate();


const mycustomData = () => {

    if(password !== confirmPassword){
      
        alert("Passwords do not match!");
        return;
    }

    Axios.post("http://127.0.0.1:8001/insert",{
        fullname,
        username,
        email,
        mobile,
        accounttype,
        initialAmount,
        password,
        accountNumber,
        location,
        branch
    })
    .then(()=>{
        alert("Registered Successfully!");
         navigate("/login"); 
    })
}

    return(
        <div className="reg">
            <div className="regi"> 
              <h2>Secure Bank</h2>
              </div>
                <form className="form-register" method="post">
                    <h2>Create a Account</h2>
                    <input type="text" placeholder="Full Name" 
                    onChange={(event)=>setFullName(event.target.value)}></input><br></br><br></br>
                    <input type="text" placeholder="Username"
                    onChange={(event)=>setUserName(event.target.value)}></input><br></br><br></br>
                     <input type="email" placeholder="Email ID"
                     onChange={(event)=>setEmail(event.target.value)}></input><br></br><br></br>
                      <input type="number" placeholder="Mobile No"
                      onChange={(event)=>setMobile(event.target.value)}></input><br></br><br></br>
                      <input 
  type="password" 
  placeholder="Password"
  onChange={(e)=>setPassword(e.target.value)}
/><br /><br />

<input 
  type="password" 
  placeholder="Confirm Password"
  onChange={(e)=>setConfirmPassword(e.target.value)}
/><br /><br />
<input 
  type="number" 
  placeholder="Account Number"
  onChange={(e)=>setAccountNumber(e.target.value)}
/><br /><br />
<input
   type="text" placeholder="Branch"
   value={branch}
   onChange={(e)=>setBranch(e.target.value)}
/><br></br><br></br>

<input
   type="text" placeholder="Location"
   value={location}
   onChange={(e)=>setLocation(e.target.value)}
/><br></br><br></br>



                    
<input placeholder="Account type"
onChange={(event)=>setAccountType(event.target.value)}></input>
<br></br><br></br>

<input type="number" placeholder="Initial Desposit Amount"
onChange={(event)=>setInitialAmount(event.target.value)}></input><br></br><br></br>
<button type="button" onClick={mycustomData}>Register</button>
<br></br><br></br>
<p>Already have an account?<a href="/login">Login In</a></p>
</form>
            
        </div>
    )
}

export default Register;