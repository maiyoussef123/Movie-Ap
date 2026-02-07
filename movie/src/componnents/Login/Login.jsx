import React, { useState, useEffect } from "react";
import './Login.css';

export default function Login({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    // مثال: اسم المستخدم admin وكلمة السر 123
    if (username === "admin" && password === "123") {
      onLogin(true); // نرفع الحالة للـ App.jsx
    } else {
      setError("Invalid username or password");
    }
  };

  return (
    <div className="container mt-5">
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <input 
          type="text" 
          placeholder="Username" 
          className="form-control mb-2"
          value={username} 
          onChange={e => setUsername(e.target.value)} 
        />
        <input 
          type="password" 
          placeholder="Password" 
          className="form-control mb-2"
          value={password} 
          onChange={e => setPassword(e.target.value)} 
        />
        <button className="btn btn-primary">Login</button>
      </form>
      {error && <p className="text-danger mt-2">{error}</p>}
      <Link to="/register" className="mt-3 d-block">Don't have an account? Register here.</Link>
    </div>
  );
}
