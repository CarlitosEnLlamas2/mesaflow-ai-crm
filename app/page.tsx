"use client";

import { useMemo, useState } from "react";

type Activity = { id:number; name:string; initials:string; channel:string; detail:string; time:string; status:string; tone:string };

const activities: Activity[] = [
  { id:1, name:"María González", initials:"MG", channel:"Llamada IA", detail:"Mesa para 4 · Hoy, 8:30 PM", time:"Ahora", status:"Confirmada", tone:"violet" },
  { id:2, name:"Carlos Méndez", initials:"CM", channel:"WhatsApp", detail:"Pedido delivery · 3 artículos · $42.50", time:"Hace 4 min", status:"En cocina", tone:"amber" },
  { id:3, name:"Sofía Ramírez", initials:"SR", channel:"Llamada IA", detail:"Pedido para recoger · 2 artículos · $28.00", time:"Hace 12 min", status:"Confirmado", tone:"blue" },
  { id:4, name:"Jorge Castillo", initials:"JC", channel:"WhatsApp", detail:"Mesa para 2 · Mañana, 1:00 PM", time:"Hace 18 min", status:"Confirmada", tone:"green" },
];

const nav = ["Inicio","Reservas","Pedidos","Clientes","Menú & inventario","Agentes IA","Analítica"];
const navIcons = ["⌂","▣","◈","♙","◇","✦","↗"];

export default function Home() {
  const [active, setActive] = useState("Inicio");
  const [range, setRange] = useState("Hoy");
  const [toast, setToast] = useState("");
  const [open, setOpen] = useState(false);
  const [agentOn, setAgentOn] = useState(true);
  const [selected, setSelected] = useState<Activity | null>(null);
  const stats = useMemo(() => range === "Hoy" ? ["24","18","$1,284","96%"] : ["152","119","$8,940","94%"], [range]);

  function notify(message:string){ setToast(message); window.setTimeout(()=>setToast(""),2500); }

  return (
    <main className="app-shell">
      <aside className="sidebar">
        <div className="brand"><span className="brand-mark">M</span><span>MesaFlow <b>AI</b></span></div>
        <div className="restaurant"><span className="avatar restaurant-avatar">LC</span><div><strong>La Cocina</strong><small>Madrid · Centro</small></div><span className="chevron">⌄</span></div>
        <nav>{nav.map((item,i)=><button key={item} className={active===item?"active":""} onClick={()=>{setActive(item);notify(`${item}: vista seleccionada`)}}><span>{navIcons[i]}</span>{item}{item==="Pedidos"&&<em>3</em>}</button>)}</nav>
        <div className="sidebar-bottom">
          <button onClick={()=>notify("Centro de ayuda abierto")}><span>?</span>Ayuda y soporte</button>
          <button onClick={()=>notify("Configuración abierta")}><span>⚙</span>Configuración</button>
          <div className="profile"><span className="avatar">AD</span><div><strong>Ana Duarte</strong><small>Administradora</small></div><span>⋮</span></div>
        </div>
      </aside>

      <section className="workspace">
        <header><div><h1>Buenos días, Ana <span>👋</span></h1><p>Esto es lo que está pasando en La Cocina hoy.</p></div><div className="header-actions"><button className="icon-btn" aria-label="Buscar" onClick={()=>notify("Búsqueda abierta")}>⌕</button><button className="icon-btn notification" aria-label="Notificaciones" onClick={()=>notify("Tienes 3 notificaciones nuevas")}>♧<i></i></button><button className="primary" onClick={()=>setOpen(true)}><b>＋</b>Nueva reserva</button></div></header>

        <div className="agent-strip">
          <div className="pulse"><i></i><span>✦</span></div>
          <div><strong>Agente IA activo</strong><p>Atendiendo llamadas y WhatsApp en tiempo real</p></div>
          <div className="live"><span></span>{agentOn?"En línea":"En pausa"}</div>
          <button onClick={()=>{setAgentOn(!agentOn);notify(agentOn?"Agente pausado":"Agente activado")}}>{agentOn?"Pausar agente":"Activar agente"}</button>
        </div>

        <div className="toolbar"><div className="tabs"><button className={range==="Hoy"?"selected":""} onClick={()=>setRange("Hoy")}>Hoy</button><button className={range==="Esta semana"?"selected":""} onClick={()=>setRange("Esta semana")}>Esta semana</button></div><button className="date">22 Jul 2026 <span>⌄</span></button></div>

        <section className="metrics">
          {[{label:"Reservas",value:stats[0],trend:"+12%",icon:"▣",sub:"vs. ayer",tone:"purple"},{label:"Pedidos",value:stats[1],trend:"+8%",icon:"◈",sub:"vs. ayer",tone:"orange"},{label:"Ingresos",value:stats[2],trend:"+18%",icon:"$",sub:"vs. ayer",tone:"green"},{label:"Atención IA",value:stats[3],trend:"2m 14s",icon:"✦",sub:"tiempo promedio",tone:"blue"}].map(card=><article className="metric" key={card.label}><div className={`metric-icon ${card.tone}`}>{card.icon}</div><div><span>{card.label}</span><h2>{card.value}</h2><p><b className={card.label==="Atención IA"?"neutral":"up"}>{card.trend}</b> {card.sub}</p></div></article>)}
        </section>

        <section className="content-grid">
          <article className="panel activity-panel">
            <div className="panel-title"><div><h3>Actividad reciente</h3><p>Reservas y pedidos gestionados por la IA</p></div><button onClick={()=>notify("Mostrando toda la actividad")}>Ver todo <span>→</span></button></div>
            <div className="activity-list">{activities.map(a=><button className="activity" key={a.id} onClick={()=>setSelected(a)}><span className={`avatar ${a.tone}`}>{a.initials}</span><div className="activity-main"><strong>{a.name}</strong><p><span className={a.channel==="WhatsApp"?"wa":"call"}>{a.channel==="WhatsApp"?"◉":"⌕"} {a.channel}</span><span className="dot">·</span>{a.detail}</p></div><div className="activity-status"><small>{a.time}</small><span className={`badge ${a.tone}`}>{a.status}</span></div><span className="row-arrow">›</span></button>)}</div>
          </article>

          <aside className="right-column">
            <article className="panel quick"><h3>Acciones rápidas</h3><div><button onClick={()=>setOpen(true)}><span className="quick-icon purple">▣</span><b>Nueva reserva</b><small>Registrar una mesa</small></button><button onClick={()=>notify("Nuevo pedido iniciado")}><span className="quick-icon orange">◈</span><b>Nuevo pedido</b><small>Delivery o recoger</small></button><button onClick={()=>notify("Menú e inventario abierto")}><span className="quick-icon green">◇</span><b>Actualizar inventario</b><small>Existencias y precios</small></button><button onClick={()=>notify("Configuración del agente abierta")}><span className="quick-icon blue">✦</span><b>Configurar agente IA</b><small>Voz, tono y respuestas</small></button></div></article>
            <article className="panel channels"><div className="panel-title"><div><h3>Canales de atención</h3><p>Rendimiento de hoy</p></div><button aria-label="Más opciones">•••</button></div><div className="channel"><span className="channel-icon phone">⌕</span><div><strong>Llamadas</strong><small>28 conversaciones</small></div><b>98%</b></div><div className="bar"><i style={{width:"98%"}}></i></div><div className="channel"><span className="channel-icon whatsapp">◉</span><div><strong>WhatsApp</strong><small>34 conversaciones</small></div><b>94%</b></div><div className="bar wa-bar"><i style={{width:"94%"}}></i></div><div className="auto-note"><span>✓</span><p><b>Confirmación automática activa</b><small>Se envía WhatsApp al terminar cada llamada</small></p></div></article>
          </aside>
        </section>
      </section>

      {toast&&<div className="toast">✓ {toast}</div>}
      {open&&<div className="modal-backdrop" onMouseDown={()=>setOpen(false)}><div className="modal" onMouseDown={e=>e.stopPropagation()}><button className="close" onClick={()=>setOpen(false)}>×</button><span className="modal-icon">▣</span><h2>Nueva reserva</h2><p>Registra una mesa manualmente. El agente IA también podrá verla.</p><label>Nombre del cliente<input placeholder="Ej. Elena Martín" autoFocus /></label><div className="form-row"><label>Personas<select defaultValue="2"><option>2</option><option>3</option><option>4</option><option>5+</option></select></label><label>Fecha<input type="date" defaultValue="2026-07-22" /></label></div><label>Hora<select defaultValue="20:30"><option>19:00</option><option>20:00</option><option>20:30</option><option>21:00</option></select></label><button className="primary modal-submit" onClick={()=>{setOpen(false);notify("Reserva creada y confirmación enviada")}}>Crear y confirmar por WhatsApp</button></div></div>}
      {selected&&<div className="modal-backdrop" onMouseDown={()=>setSelected(null)}><div className="modal detail-modal" onMouseDown={e=>e.stopPropagation()}><button className="close" onClick={()=>setSelected(null)}>×</button><span className={`avatar large ${selected.tone}`}>{selected.initials}</span><h2>{selected.name}</h2><span className={`badge ${selected.tone}`}>{selected.status}</span><div className="detail-box"><small>Solicitud</small><strong>{selected.detail}</strong></div><div className="transcript"><small>Resumen generado por IA</small><p>El cliente confirmó los datos, consultó disponibilidad y aceptó la recomendación. Se envió la confirmación automáticamente por WhatsApp.</p></div><button className="primary modal-submit" onClick={()=>{setSelected(null);notify("Conversación abierta")}}>Ver conversación completa</button></div></div>}
    </main>
  );
}
