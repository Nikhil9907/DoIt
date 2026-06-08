import React from 'react'
import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import './Dashboard.css'
import Todo from './Todo'

function Dashboard() {
    const navigate = useNavigate();
    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('email');
        navigate('/login');
    };
    return (
    <div className="dashboard-container">
      <div className="dashboard-card">
        <h2>Welcome to Dashboard! 🎉</h2>
        <p>You are logged in successfully!</p>
        <p>Logged in as: <b>{localStorage.getItem('email')}</b></p>
        {/* <p>Your Logged in as: {localStorage.getItem('email')}</p> */}
        <Todo />
        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </div>
  );
}

export default Dashboard;