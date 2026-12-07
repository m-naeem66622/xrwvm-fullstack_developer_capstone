import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import './Login.css';
import Header from '../Header/Header';

export default function Login() {
  const [userName,setUserName] = useState('');
  const [password,setPassword] = useState('');
  const [error,setError] = useState('');
  const navigate = useNavigate();
  const login = async e => {
    e.preventDefault(); setError('');
    try {
      const res = await fetch('/djangoapp/login',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({userName,password})});
      const data = await res.json();
      if (!res.ok || data.status !== 'Authenticated') throw new Error('Invalid username or password');
      sessionStorage.setItem('username',data.userName);
      navigate('/dealers');
    } catch(err) { setError(err.message); }
  };
  return <><Header/><div className="modalContainer"><form className="login_panel" onSubmit={login}>
    <h2>Login</h2><label>Username</label><input className="input_field" value={userName} onChange={e=>setUserName(e.target.value)} required />
    <label>Password</label><input className="input_field" type="password" value={password} onChange={e=>setPassword(e.target.value)} required />
    {error && <p role="alert">{error}</p>}<button className="action_button" type="submit">Login</button>
    <p><Link to="/register">Register Now</Link></p>
  </form></div></>;
}
