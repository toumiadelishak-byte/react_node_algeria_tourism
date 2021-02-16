import React from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
  const highlights = [
    { icon:'🏔️', nom:'Hoggar', wilaya:'Tamanrasset', cat:'Naturel' },
    { icon:'🏛️', nom:'Timgad', wilaya:'Batna', cat:'Historique' },
    { icon:'🌊', nom:'Béjaïa', wilaya:'Béjaïa', cat:'Naturel' },
    { icon:'🕌', nom:'Tlemcen', wilaya:'Tlemcen', cat:'Culturel' },
  ];
  return (
    <div>
      <div style={{background:'linear-gradient(135deg,#15803d,#166534)',color:'white',padding:'5rem 4rem',textAlign:'center'}}>
        <h1 style={{fontSize:'3rem',fontWeight:900}}>Découvrez l'Algérie 🇩🇿</h1>
        <p style={{fontSize:'1.2rem',margin:'1rem 0 2rem',opacity:.9}}>Des déserts du Sahara aux plages méditerranéennes</p>
        <Link to="/sites" style={{background:'white',color:'#15803d',padding:'.85rem 2.5rem',borderRadius:8,fontWeight:700,textDecoration:'none'}}>Explorer</Link>
      </div>
      <div style={{padding:'4rem'}}>
        <h2 style={{textAlign:'center',fontSize:'2rem',fontWeight:800,marginBottom:'2rem'}}>Sites Incontournables</h2>
        <div style={{display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:'1.5rem'}}>
          {highlights.map(h=>(
            <div key={h.nom} style={{background:'white',border:'1px solid #e5e7eb',borderRadius:8,padding:'2rem',textAlign:'center',boxShadow:'0 4px 16px rgba(0,0,0,.08)'}}>
              <div style={{fontSize:'3rem'}}>{h.icon}</div>
              <h3 style={{fontWeight:700,margin:'.5rem 0'}}>{h.nom}</h3>
              <p style={{color:'#6b7280'}}>{h.wilaya} · {h.cat}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
