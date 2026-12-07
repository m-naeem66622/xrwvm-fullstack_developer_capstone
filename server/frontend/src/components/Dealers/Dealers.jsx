import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Header from '../Header/Header';
import './Dealers.css';

export default function Dealers() {
  const [dealers,setDealers] = useState([]);
  const [states,setStates] = useState([]);
  const [state,setState] = useState('All');
  const loggedIn = Boolean(sessionStorage.getItem('username'));
  useEffect(() => {
    fetch('/djangoapp/get_dealers').then(r=>r.json()).then(d=>{
      const rows=d.dealers || []; setDealers(rows); setStates([...new Set(rows.map(x=>x.state).filter(Boolean))].sort());
    }).catch(console.error);
  },[]);
  const filter = async value => {
    setState(value);
    const d = await fetch(`/djangoapp/get_dealers/${encodeURIComponent(value)}`).then(r=>r.json());
    setDealers(d.dealers || []);
  };
  return <><Header/><main className="container py-4"><h1>Our Dealerships</h1>
    <label className="me-2">Filter by state</label><select value={state} onChange={e=>filter(e.target.value)}><option>All</option>{states.map(s=><option key={s}>{s}</option>)}</select>
    <div className="table-responsive mt-3"><table className="table table-striped"><thead><tr><th>ID</th><th>Dealer Name</th><th>City</th><th>Address</th><th>Zip</th><th>State</th>{loggedIn&&<th>Review Dealer</th>}</tr></thead>
    <tbody>{dealers.map(d=><tr key={d.id}><td>{d.id}</td><td><Link to={`/dealer/${d.id}`}>{d.full_name}</Link></td><td>{d.city}</td><td>{d.address}</td><td>{d.zip}</td><td>{d.state}</td>{loggedIn&&<td><Link to={`/postreview/${d.id}`}>Post Review</Link></td>}</tr>)}</tbody></table></div>
  </main></>;
}
