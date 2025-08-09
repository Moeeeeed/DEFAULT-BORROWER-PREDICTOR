import {  useNavigate } from "react-router-dom";
import { useState } from "react";
export default function Login() {
   
   const navigate =useNavigate();

   const [email,setEmail]=useState("");
   const [password,setPassword]=useState("");


   const onchangesubmit = async (e) => {
    e.preventDefault();
    const logininfo = {
      email,
      password,
    };

    try {
      const response = await fetch("http://192.168.18.44:5000/auth/api/logininfo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(logininfo),
      });

      const result = await response.json();

      if (response.status === 200) {
        localStorage.setItem("login",true);
        navigate("/dashboard");
        localStorage.setItem("email",email)
        localStorage.setItem("password",password)
        alert("Logged in successfully!");
      } else {
        console.log(result.msg)
        alert("Error: " + (result.msg || "Login failed"));
      }
    } catch (error) {
      alert("Error submitting form");
      console.error(error);
    }
  };
  return (
    <div className="login-page flex flex-row w-full min-h-screen overflow-hidden  overflow--hidden">
      <div
        className="bg-cover w-1/2 px-3"
        style={{
          backgroundImage: "url('/images.jpg')",
          height: "80vh",
          margin:'4px',
          backgroundSize: "cover",
          backgroundRepeat: "no-repeat",
          
        }}
      ></div>
     <span className="relative text-nowrap text-green-700 700 left-70  top-25 text-3xl">
  <h1>USER-LOGIN</h1>
</span>
      <div className="form-filling w-1/2  z-50 flex items-center justify-center">
        
        <form onSubmit={onchangesubmit} className="login flex flex-col gap-4 w-3/4 p-4">
        
         <label>
          Email<br>
          </br>
          <input required type="email"  value={email} onChange={(e)=>(setEmail(e.target.value))}className="email-field border p-2 sm:w-50 md:w-100" placeholder="Enter your email" />
         </label>
         <label>
          Password
          <br>
          </br>
          <input required type="password"autoComplete="new-password"  value={password} onChange={(e)=>(setPassword(e.target.value))}className="pass-field border p-2 md:w-100 sm:w-50" placeholder="Password" />
         </label>
        
          <button type="submit" className="bg-green-600 text-white p-2 z-50 rounded">Login</button>
        </form>
          <div className="create-account relative top-42 text-nowrap right-80 hover:text-green-700">
        <button onClick={()=>{
          navigate("/createaccount")  
        }
      }>
        Want to Create Account?
        </button>
      </div>
      </div>
    
    </div>

  );
}
