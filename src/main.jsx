import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowRight, ArrowLeft, Gift, LockKeyhole, Sparkles, X } from 'lucide-react';
import confetti from 'canvas-confetti';
import { draw } from './draw';
import './style.css';

const names = Object.keys(draw).sort((a,b) => a.localeCompare(b, 'pt-BR'));
function App() {
  const [selected, setSelected] = useState(null);
  const [code, setCode] = useState('');
  const [error, setError] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const input = useRef(null);
  const close = () => { setSelected(null); setCode(''); setError(false); setRevealed(false); };
  useEffect(() => { if (!selected) return; const onKey = e => { if (e.key === 'Escape') close(); }; document.addEventListener('keydown', onKey); document.body.style.overflow = 'hidden'; return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = ''; }; }, [selected]);
  useEffect(() => { if (selected && !revealed) input.current?.focus(); }, [selected, revealed]);
  function reveal(e) {
    e.preventDefault();
    if (code !== draw[selected].code) { setError(true); return; }
    setError(false); setRevealed(true);
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      confetti({ particleCount: 130, spread: 80, origin: { y: .65 }, colors: ['#64182b', '#c89b52', '#f1d6a3', '#ffffff'] });
    }
  }
  return <><header className="topbar"><div className="topbar-inner"><a className="brand" href="#inicio" aria-label="Renova, início"><img src="/renova.png" alt=""/><span>RENOVA <small>AMIGO SECRETO</small></span></a><span className="top-note"><Sparkles size={14}/> Um encontro de amigos</span></div></header>
    <main id="inicio"><section className="hero"><div className="eyebrow"><span></span> UM MOMENTO PARA COMPARTILHAR <span></span></div><h1>Amigo secreto <em>Renova.</em></h1><p>A amizade fica ainda mais especial quando celebramos juntos.</p></section>
    <section className="participants" aria-labelledby="participants-title"><div className="section-heading"><div><span className="section-kicker">É HORA DA DESCOBERTA</span><h2 id="participants-title">Quem é você?</h2><p>Escolha seu nome para descobrir quem você tirou.</p></div><div className="count"><span>08</span> PARTICIPANTES</div></div>
      <div className="grid">{names.map((name,i)=><button className="person-card" key={name} onClick={()=>setSelected(name)}><span className="person-info"><strong>{name}</strong></span><span className="arrow"><ArrowRight size={18}/></span></button>)}</div>
      <div className="privacy"><LockKeyhole size={16}/><span>Cada descoberta é especial. Use seu código para revelar seu amigo.</span></div>
    </section><div className="bottom-ornament"><span></span><Gift size={19}/><span></span></div></main>
    <footer>Feito com carinho para o <strong>Renova</strong> <span>✦</span></footer>
    {selected && <div className="overlay" onMouseDown={e=>{if(e.target===e.currentTarget) close()}}><div className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title"><button className="close" onClick={close} aria-label="Fechar"><X size={20}/></button>{!revealed ? <><div className="modal-icon"><LockKeyhole size={25}/></div><span className="section-kicker">SUA VEZ DE DESCOBRIR</span><h2 id="modal-title">Olá, {selected}!</h2><p>Digite seu código pessoal para descobrir quem é o seu amigo secreto.</p><form onSubmit={reveal}><label htmlFor="code">Seu código</label><input ref={input} id="code" type="password" inputMode="numeric" autoComplete="off" maxLength={6} placeholder="Digite seu código" value={code} onChange={e=>{setCode(e.target.value.replace(/\D/g,''));setError(false)}} aria-invalid={error} aria-describedby={error?'code-error':undefined}/>{error && <span className="error" id="code-error" role="alert">Código incorreto. Tente novamente.</span>}<button className="primary" type="submit">Revelar meu amigo <ArrowRight size={18}/></button></form><button className="back" onClick={close}><ArrowLeft size={15}/> Voltar para a lista</button></> : <><div className="modal-icon celebrate"><Gift size={27}/></div><span className="section-kicker">O MOMENTO CHEGOU!</span><h2 id="modal-title">{selected}, você tirou...</h2><p>Prepare o carinho e a surpresa para</p><div className="result"><Sparkles size={19}/><strong>{draw[selected].friend}</strong><Sparkles size={19}/></div><p className="result-note">Agora é segredo, hein? 🤫</p><button className="primary" onClick={close}>Guardar segredo</button></>}</div></div>}</>;
}

createRoot(document.getElementById('root')).render(<App />);
