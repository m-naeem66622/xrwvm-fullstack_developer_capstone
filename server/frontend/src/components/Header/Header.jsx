import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../assets/style.css';
import '../assets/bootstrap.min.css';

export default function Header() {
  const [username,setUsername] = useState(sessionStorage.getItem('username') || '');
  const navigate = useNavigate();
  const logout = async () => {
    await fetch('/djangoapp/logout');
    sessionStorage.clear(); setUsername(''); navigate('/');
  };
  return <nav className="navbar navbar-expand-lg navbar-light px-3" style={{backgroundColor:'darkturquoise',minHeight:'76px'}}>
    <Link className="navbar-brand fw-bold" to="/">Cars Dealership</Link>
    <div className="navbar-nav me-auto">
      <Link className="nav-link" to="/">Home</Link><Link className="nav-link" to="/dealers">Dealers</Link>
      <Link className="nav-link" to="/about">About Us</Link><Link className="nav-link" to="/contact">Contact Us</Link>
    </div>
    <div className="d-flex align-items-center gap-3">
      {username ? <><span className="fw-bold">{username}</span><button className="btn btn-outline-dark btn-sm" onClick={logout}>Logout</button></> :
      <><Link to="/login">Login</Link><Link to="/register">Register</Link></>}
    </div>
  </nav>;
}
