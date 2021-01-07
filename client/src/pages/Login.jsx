import React, { useState } from 'react';
import axios from 'axios';

export default function Login() {
  const [form, setForm] = useState({ email:'', password:'' });
  const [msg, setMsg] = useState('');

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      const r = await axios.post('/api/auth/login', form);
      localStorage.setItem('token', r.data.token);
      setMsg(`Bienvenue, ${r.data.user.nom} !`);
    } catch { setMsg('Identifiants incorrects'); }
  };

  return (
    <div style={{display:'flex',justifyContent:'center',padding:'5rem 1rem'}}>
      <form onSubmit={handleSubmit} style={{background:'white',padding:'2.5rem',borderRadius:12,boxShadow:'0 4px 24px rgba(0,0,0,.1)',width:'100%',maxWidth:400}}>
        <h2 style={{fontWeight:800,marginBottom:'1.5rem'}}>Connexion</h2>
        <input type="email" placeholder="Email" value={form.email}
          onChange={e=>setForm({...form,email:e.target.value})}
          style={{width:'100%',padding:'.75rem',marginBottom:'1rem',border:'1px solid #d1d5db',borderRadius:8,boxSizing:'border-box'}} />
        <input type="password" placeholder="Mot de passe" value={form.password}
          onChange={e=>setForm({...form,password:e.target.value})}
          style={{width:'100%',padding:'.75rem',marginBottom:'1rem',border:'1px solid #d1d5db',borderRadius:8,boxSizing:'border-box'}} />
        <button type="submit"
          style={{width:'100%',padding:'.85rem',background:'#15803d',color:'white',border:'none',borderRadius:8,fontWeight:700,cursor:'pointer'}}>
          Se connecter
        </button>
        {msg && <p style={{marginTop:'1rem',color:msg.includes('Bienvenue')?'green':'red'}}>{msg}</p>}
      </form>
    </div>
  );
}
