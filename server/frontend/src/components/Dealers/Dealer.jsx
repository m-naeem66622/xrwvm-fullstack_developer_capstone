import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import Header from '../Header/Header';
import './Dealers.css';

export default function Dealer() {
  const {id}=useParams(); const [dealer,setDealer]=useState(null); const [reviews,setReviews]=useState([]);
  useEffect(()=>{
    fetch(`/djangoapp/dealer/${id}`).then(r=>r.json()).then(d=>setDealer(d.dealer?.[0] || null));
    fetch(`/djangoapp/reviews/dealer/${id}`).then(r=>r.json()).then(d=>setReviews(d.reviews || []));
  },[id]);
  return <><Header/><main className="container py-4">
    {dealer ? <><h1>{dealer.full_name}</h1><p>{dealer.city}, {dealer.address}, {dealer.zip}, {dealer.state}</p>
    {sessionStorage.getItem('username') && <Link className="btn btn-primary mb-3" to={`/postreview/${id}`}>Review Dealer</Link>}
    <h2>Customer Reviews</h2>{reviews.length ? reviews.map(r=><article className="card p-3 mb-3" key={r.id}><p>{r.review}</p><small>{r.name} | {r.car_make} {r.car_model} {r.car_year} | {r.sentiment || 'neutral'}</small></article>) : <p>No reviews yet.</p>}</> : <p>Loading dealer...</p>}
  </main></>;
}
