import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Header from '../Header/Header';
import './Dealers.css';

export default function PostReview() {
  const {id}=useParams(); const navigate=useNavigate();
  const [dealer,setDealer]=useState(null); const [cars,setCars]=useState([]);
  const [review,setReview]=useState(''); const [date,setDate]=useState(''); const [car,setCar]=useState(''); const [year,setYear]=useState('2020'); const [error,setError]=useState('');
  useEffect(()=>{
    fetch(`/djangoapp/dealer/${id}`).then(r=>r.json()).then(d=>setDealer(d.dealer?.[0] || null));
    fetch('/djangoapp/get_cars').then(r=>r.json()).then(d=>setCars(d.CarModels || []));
  },[id]);
  const submit=async e=>{
    e.preventDefault(); setError('');
    const [car_make,car_model]=car.split('|');
    const payload={name:sessionStorage.getItem('username'),dealership:id,review,purchase:true,purchase_date:date,car_make,car_model,car_year:year};
    try {
      const res=await fetch('/djangoapp/add_review',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)});
      const data=await res.json(); if(!res.ok) throw new Error(data.error || 'Review could not be saved');
      navigate(`/dealer/${id}`);
    } catch(err){setError(err.message);}
  };
  return <><Header/><main className="container py-4"><h1>Post a review {dealer ? `for ${dealer.full_name}` : ''}</h1>
    <form onSubmit={submit} className="review-form">
      <label className="form-label" htmlFor="review">Review</label><textarea id="review" className="form-control mb-3" rows="5" value={review} onChange={e=>setReview(e.target.value)} required/>
      <label className="form-label">Purchase Date</label><input className="form-control mb-3" type="date" value={date} onChange={e=>setDate(e.target.value)} required/>
      <label className="form-label">Car Make and Model</label><select className="form-select mb-3" value={car} onChange={e=>setCar(e.target.value)} required><option value="">Choose Car Make and Model</option>{cars.map((c,i)=><option key={i} value={`${c.CarMake}|${c.CarModel}`}>{c.CarMake} {c.CarModel}</option>)}</select>
      <label className="form-label">Car Year</label><input className="form-control mb-3" type="number" min="2015" max="2023" value={year} onChange={e=>setYear(e.target.value)} required/>
      {error&&<p role="alert">{error}</p>}<button className="btn btn-primary" type="submit">Post Review</button>
    </form>
  </main></>;
}
