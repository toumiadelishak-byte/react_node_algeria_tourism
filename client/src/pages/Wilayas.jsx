import React, { useState, useEffect } from 'react';
import axios from 'axios';

export default function Wilayas() {
  const [wilayas, setWilayas] = useState([]);
  useEffect(() => {
    axios.get('/api/wilayas').then(r=>setWilayas(r.data)).catch(()=>{});
  }, []);
  return (
    <div style={{padding:'3rem 4rem'}}>
      <h1 style={{fontSize:'2rem',fontWeight:800,marginBottom:'2rem'}}>Les Wilayas d'Algérie</h1>
      <div style={{display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:'1.5rem'}}>
        {wilayas.map(w=>(
          <div key={w.code} style={{background:'white',border:'1px solid #e5e7eb',borderRadius:8,padding:'1.5rem',textAlign:'center'}}>
            <div style={{fontSize:'2rem',marginBottom:'.5rem'}}>🗺️</div>
            <h3 style={{fontWeight:700}}>{w.nom}</h3>
            <p style={{color:'#6b7280',fontSize:'.875rem'}}>Code: {w.code} · {w.region}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
