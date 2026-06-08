// import React from "react";

import axios from "axios";
import './login.css';
import { useNavigate } from "react-router-dom";
import React, { useState, useEffect } from "react";

function Register(){
  const navigate = useNavigate();
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      navigate('/dashboard');
}
  }, []);
  const [email, setEmail] = useState("");
  const [ password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try{
      const response = await axios.post("http://localhost:5001/api/auth/register", {email, password});
      setIsError(false);
      setMessage(response.data.message);
    }
    catch(error){
      setIsError(true);
      setMessage(error.response.data.message);
    }
  };
  return (
    <div className="login-container">
      <div className="login-card">
        <h2>Create Account</h2>
        <p>Sign up to get started</p>
        <form onSubmit={handleSubmit}>
          <input type= "email" placeholder="Enter your email" value={email} onChange={(e)=> setEmail(e.target.value)}/>
          <input type= "password" placeholder="Enter your password" value={password} onChange={(e)=> setPassword(e.target.value)}/>
          <button type="submit">Register</button>
        </form>
        <p>Already have an account? <span onClick={() => navigate('/login')} style={{color: '#6c5ce7', cursor: 'pointer'}}>Login</span></p>
      </div>

      </div>
  );
}

export default Register;