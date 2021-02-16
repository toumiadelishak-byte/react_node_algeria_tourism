import React, { useState, useEffect } from 'react';
import axios from 'axios';

export default function Sites() {
  const [sites, setSites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [categorie, setCategorie] = useState('');

  useEffect(() => {
    axios.get('/api/sites', { params: { search, categorie } })
      .then(r => { setSites(r.data.sites || []); setLoading(false); })
      .catch(() => setLoading(false));
  }, [search, categorie]);

  if (loading) return <p style={{textAlign:'center',padding:'4rem'}}>Chargement...</p>;

  return (
    <div style={{padding:'3rem 4rem'}}>
      <h1 style={{fontSize:'2rem',fontWeight:800,marginBottom:'2rem'}}>Sites Touristiques</h1>
      <div style={{display:'flex',gap:'1rem',marginBottom:'2rem'}}>
        <input placeholder="Rechercher..." value={search} onChange={e=>setSearch(e.target.value)}
          style={{padding:'.7rem 1rem',border:'1px solid #d1d5db',borderRadius:8,flex:1}} />
        <select value={categorie} onChange={e=>setCategorie(e.target.value)}
          style={{padding:'.7rem 1rem',border:'1px solid #d1d5db',borderRadius:8}}>
          <option value="">Toutes catégories</option>
          <option value="historique">Historique</option>
          <option value="naturel">Naturel</option>
          <option value="culturel">Culturel</option>
          <option value="religieux">Religieux</option>
        </select>
      </div>
      {sites.length === 0
        ? <p style={{color:'#6b7280'}}>Aucun site trouvé. (Connectez l'API pour afficher les données)</p>
        : <div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:'2rem'}}>
            {sites.map(s=>(
              <div key={s._id} style={{border:'1px solid #e5e7eb',borderRadius:8,overflow:'hidden'}}>
                <div style={{height:160,background:'#f0fdf4',display:'flex',alignItems:'center',justifyContent:'center',fontSize:'3rem'}}>🏔️</div>
                <div style={{padding:'1.2rem'}}>
                  <h3 style={{fontWeight:700}}>{s.nom}</h3>
                  <p style={{color:'#6b7280',fontSize:'.875rem'}}>{s.wilaya} · {s.categorie}</p>
                </div>
              </div>
            ))}
          </div>
      }
    </div>
  );
}
