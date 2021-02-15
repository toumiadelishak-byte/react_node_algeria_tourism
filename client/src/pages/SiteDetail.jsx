import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';

export default function SiteDetail() {
  const { id } = useParams();
  const [site, setSite] = useState(null);
  useEffect(() => {
    axios.get(`/api/sites/${id}`).then(r=>setSite(r.data)).catch(()=>{});
  }, [id]);
  if (!site) return <p style={{textAlign:'center',padding:'4rem'}}>Chargement...</p>;
  return (
    <div style={{maxWidth:800,margin:'3rem auto',padding:'0 1rem'}}>
      <div style={{background:'#f0fdf4',height:300,borderRadius:12,display:'flex',alignItems:'center',justifyContent:'center',fontSize:'5rem',marginBottom:'2rem'}}>🏔️</div>
      <h1 style={{fontSize:'2rem',fontWeight:900}}>{site.nom}</h1>
      <p style={{color:'#6b7280',marginTop:'.5rem'}}>{site.wilaya} · {site.categorie}</p>
      <p style={{marginTop:'1.5rem',lineHeight:1.7}}>{site.description}</p>
    </div>
  );
}
