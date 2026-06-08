import React,{ useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./login.css";

function Login(){
  const navigate = useNavigate();
  const [email,setEmail] = useState("");
  const[password,setPassword] = useState("");
  const[showPassword,setShowPassword] = useState(false);
  const [message,setMessage] = useState("");
  const [iserror,setIsError] = useState("");
  const handleSubmit = async (e) => {
    e.preventDefault();
    // Here you can add your login logic, such as making an API call to authenticate the user
    try{
      const response = await axios.post('http://localhost:5001/api/auth/login', {email, password});
      setIsError(false);
      setMessage(response.data.message);
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('email', response.data.email);
      navigate('/dashboard');
    }
    catch(err){
      setIsError(true);
      setMessage(err.response.data.message);
    }
  }
  return(
    <div className="login-container">
      <div className="login-card">
        <h2>Welcome back!</h2>
        <p>Enter your credentials to access your account.</p>
        <p className={iserror ? "message error" : "message"}>{message}</p>
        
        <form onSubmit={handleSubmit}>
          <input type="email" placeholder = "Enter your email please" value={email} onChange={(e)=>setEmail(e.target.value)} />
          <input type ={showPassword ? "text":"password"} placeholder = "Enter your password please" value = {password} onChange={(e)=>setPassword(e.target.value)}/>
          <button type = "button" className="toggle-password" onClick={()=>setShowPassword(!showPassword)}>{showPassword ? "Hide":"Show"} password</button>
          <button type="submit">Login</button>
      </form>
      <p>Don't have an account? <span onClick={() => navigate('/register')} style={{color: '#6c5ce7', cursor: 'pointer'}}>Register</span></p>
    </div>
    </div>
  );
}

export default Login;