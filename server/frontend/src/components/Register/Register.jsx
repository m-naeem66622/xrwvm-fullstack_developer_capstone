import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Register.css';
import Header from '../Header/Header';

export default function Register() {
  const [form, setForm] = useState({ username:'', firstName:'', lastName:'', email:'', password:'' });
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const update = e => setForm({...form, [e.target.name]: e.target.value});
  const submit = async e => {
    e.preventDefault(); setError('');
    try {
      const response = await fetch('/djangoapp/register', {
        method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(form)
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Registration failed');
      navigate('/login');
    } catch (err) { setError(err.message); }
  };
  return <><Header/><section className="register_container">
    <h1 className="header">Create account</h1>
    <form className="inputs" onSubmit={submit}>
      <input className="input_field" name="username" placeholder="Username" value={form.username} onChange={update} required />
      <input className="input_field" name="firstName" placeholder="First Name" value={form.firstName} onChange={update} required />
      <input className="input_field" name="lastName" placeholder="Last Name" value={form.lastName} onChange={update} required />
      <input className="input_field" type="email" name="email" placeholder="Email" value={form.email} onChange={update} required />
      <input className="input_field" type="password" name="password" placeholder="Password" value={form.password} onChange={update} minLength="8" required />
      {error && <p role="alert">{error}</p>}
      <div className="submit_panel"><button className="submit" type="submit">Register</button></div>
    </form>
    <p className="text-center">Already registered? <Link to="/login">Login</Link></p>
  </section></>;
}
