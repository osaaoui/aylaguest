import { useState, useEffect } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import {
  Search, Shield, CreditCard, MessageSquare, MapPin, Calendar,
  Plus, Edit2, ChevronRight, TrendingUp, Star, Home, Users, LogOut
} from "lucide-react";

// ─── Theme ────────────────────────────────────────────────────────────────────
const BLUE   = "#2A5CAA";
const BLUE_DK= "#1E4080";
const BLUE_LT= "#EBF3FB";
const GOLD   = "#D4AF37";
const GREEN  = "#27AE60";
const RED_C  = "#E74C3C";
const G = {
  50:"#F8F9FA", 100:"#F0F2F5", 200:"#E2E6EA",
  400:"#9EA8B3", 600:"#6B7684", 700:"#4A5568",
  800:"#2D3748", 900:"#1A202C"
};
const SERIF  = "'Playfair Display', Georgia, serif";
const SANS   = "'Lato', system-ui, sans-serif";

// ─── Data ─────────────────────────────────────────────────────────────────────
const PROPS = [
  {id:1,title:"Appartement Hydra Alger",   loc:"Hydra, Alger",         price:8500,  stars:5,reviews:42,type:"Appartement",img:"/appartement_hydra_alger.png"},
  {id:2,title:"Chalet Tizi Ouzou",          loc:"Tizi Ouzou",           price:15000, stars:5,reviews:28,type:"Chalet",     img:"/chalet_tizi_ouzou.png"},
  {id:3,title:"Maison Moderne Béjaïa",      loc:"Béjaïa",               price:22000, stars:4,reviews:18,type:"Maison",     img:"/maison_moderne_bejaia.png"},
  {id:4,title:"Appartement Oran",           loc:"Centre-ville, Oran",   price:10500, stars:5,reviews:33,type:"Appartement",img:"/appartement_oran.png"},
  {id:5,title:"Appartement Béjaïa",         loc:"Béjaïa, côte Est",     price:12000, stars:4,reviews:21,type:"Appartement",img:"/appartement_bejaia.png"},
  {id:6,title:"Appartement Alger",          loc:"Alger-Centre",         price:18500, stars:5,reviews:15,type:"Appartement",img:"/appartement_alger.png"},
];

const REV_DATA = [
  {m:"Jan",v:95},{m:"Fév",v:110},{m:"Mar",v:125},{m:"Avr",v:108},{m:"Mai",v:142}
];

const CLIENT_RESERVATIONS = [
  {label:"Appartement Vue Mer — Alger",dates:"15 mai → 18 mai",amount:"29 450 DA",status:"Confirmé"},
  {label:"Villa Kabylie — Piscine",dates:"22 juin → 25 juin",amount:"52 500 DA",status:"Attente"},
  {label:"Riad Constantine",dates:"10 jan → 13 jan",amount:"34 000 DA",status:"Terminé"},
];

const HOST_RESERVATIONS = [
  {v:"Sofia A.",l:"Apt. Vue Mer",a:"15 mai",d:"18 mai",n:3,t:"29 450 DA",s:"Confirmé"},
  {v:"Damien B.",l:"Apt. Vue Mer",a:"20 mai",d:"23 mai",n:3,t:"29 450 DA",s:"Attente"},
  {v:"Karim M.",l:"Studio",a:"22 mai",d:"24 mai",n:2,t:"15 600 DA",s:"Confirmé"},
  {v:"Amira L.",l:"Apt. Vue Mer",a:"01 juin",d:"05 juin",n:4,t:"38 500 DA",s:"Attente"},
];

const BLOG_POSTS = [
  {cat:"Guide",title:"Top 10 des logements à Alger en 2025",ex:"Notre sélection des meilleurs appartements et villas pour un séjour parfait à Alger.",date:"12 mai 2025",readTime:"8 min",icon:"🏙️",grad:"linear-gradient(135deg,#2193b0,#6dd5ed)"},
  {cat:"Conseils hôtes",title:"Comment préparer votre logement pour les voyageurs",ex:"Optimisez votre annonce, accueillez vos clients et maximisez vos revenus locatifs.",date:"5 mai 2025",readTime:"6 min",icon:"🏡",grad:"linear-gradient(135deg,#8360c3,#2ebf91)"},
  {cat:"Destination",title:"Guide des activités en Kabylie",ex:"Randonnées, villages berbères et cuisine traditionnelle — tout pour explorer la Kabylie.",date:"28 avr 2025",readTime:"10 min",icon:"⛰️",grad:"linear-gradient(135deg,#11998e,#38ef7d)"},
  {cat:"Destination",title:"Tamanrasset & le Sahara : l'aventure ultime",ex:"Partez à la découverte des dunes de sable et du plateau du Tassili n'Ajjer.",date:"20 avr 2025",readTime:"12 min",icon:"🌵",grad:"linear-gradient(135deg,#f7971e,#ffd200)"},
  {cat:"Guide",title:"Les plus belles plages algériennes",ex:"D'Annaba à Béjaïa : les 15 plus belles plages pour vos vacances estivales.",date:"15 avr 2025",readTime:"7 min",icon:"🌊",grad:"linear-gradient(135deg,#ee0979,#ff6a00)"},
  {cat:"Culture",title:"Constantine, la ville des ponts suspendus",ex:"Plongez dans l'histoire de Constantine, joyau architectural de l'Est algérien.",date:"8 avr 2025",readTime:"9 min",icon:"🕌",grad:"linear-gradient(135deg,#4facfe,#00f2fe)"},
];

// ─── Shared UI components ──────────────────────────────────────────────────────
const Stars = ({ n = 5 }) => (
  <span style={{ color: GOLD, fontSize: 14 }}>
    {"★".repeat(Math.min(n, 5))}{"☆".repeat(5 - Math.min(n, 5))}
  </span>
);

const Btn = ({ onClick, children, variant = "primary", style: extra = {}, ...rest }) => (
  <button
    onClick={onClick}
    style={{
      background: variant === "primary" ? BLUE : "#fff",
      color: variant === "primary" ? "#fff" : BLUE,
      border: variant === "primary" ? "none" : `1.5px solid ${BLUE}`,
      padding: "10px 22px", borderRadius: 8, fontSize: 14,
      fontWeight: 700, cursor: "pointer", fontFamily: SANS,
      transition: "opacity .15s", ...extra,
    }}
    onMouseOver={e => e.currentTarget.style.opacity = "0.85"}
    onMouseOut={e => e.currentTarget.style.opacity = "1"}
    {...rest}
  >
    {children}
  </button>
);

const Tag = ({ children }) => (
  <span style={{
    display: "inline-block", background: BLUE_LT, color: BLUE,
    fontSize: 12, fontWeight: 700, textTransform: "uppercase",
    letterSpacing: 1, padding: "4px 14px", borderRadius: 20,
  }}>
    {children}
  </span>
);

const SectionHeader = ({ tag, title, sub }) => (
  <div style={{ textAlign: "center", marginBottom: 48 }}>
    <Tag>{tag}</Tag>
    <h2 style={{ fontFamily: SERIF, fontSize: 34, fontWeight: 700, color: G[900], margin: "12px 0" }}>{title}</h2>
    {sub && <p style={{ fontSize: 17, color: G[600], maxWidth: 520, margin: "0 auto", lineHeight: 1.6 }}>{sub}</p>}
  </div>
);

const StatusBadge = ({ s }) => {
  const map = { Confirmé:{bg:"#E8F5E9",c:"#2E7D32"}, Attente:{bg:"#FFF8E1",c:"#F57F17"}, Terminé:{bg:BLUE_LT,c:BLUE} };
  const m = map[s] || map.Confirmé;
  return (
    <span style={{ display:"inline-block", padding:"3px 10px", borderRadius:20, fontSize:11, fontWeight:700, background:m.bg, color:m.c }}>{s}</span>
  );
};

const FormInput = ({ label, type = "text", children, ...rest }) => (
  <div style={{ marginBottom: 16 }}>
    {label && <label style={{ display:"block", fontSize:13, fontWeight:700, color:G[700], marginBottom:5 }}>{label}</label>}
    {type === "textarea" ? (
      <textarea style={{ width:"100%", border:`1px solid ${G[200]}`, borderRadius:8, padding:"10px 14px", fontSize:14, outline:"none", resize:"vertical", fontFamily:SANS }} {...rest}/>
    ) : type === "select" ? (
      <select style={{ width:"100%", border:`1px solid ${G[200]}`, borderRadius:8, padding:"10px 14px", fontSize:14, outline:"none", background:"#fff", fontFamily:SANS }} {...rest}>{children}</select>
    ) : (
      <input type={type} style={{ width:"100%", border:`1px solid ${G[200]}`, borderRadius:8, padding:"10px 14px", fontSize:14, outline:"none", fontFamily:SANS }} {...rest}/>
    )}
  </div>
);

// Property card (used in Home + Search)
const PropertyCard = ({ p, onView, compact = false }) => (
  <div
    onClick={onView}
    style={{ borderRadius:12, overflow:"hidden", border:`1px solid ${G[200]}`, cursor:"pointer", background:"#fff", transition:"transform .15s, box-shadow .15s" }}
    onMouseOver={e => { e.currentTarget.style.transform="translateY(-3px)"; e.currentTarget.style.boxShadow=`0 8px 24px rgba(42,92,170,.14)`; }}
    onMouseOut={e => { e.currentTarget.style.transform=""; e.currentTarget.style.boxShadow=""; }}
  >
    <div style={{ height:compact?150:200, position:"relative", overflow:"hidden" }}>
      <img
        src={p.img}
        alt={p.title}
        style={{ width:"100%", height:"100%", objectFit:"cover", display:"block" }}
      />
      <span style={{ position:"absolute", top:10, left:10, background:"rgba(255,255,255,.9)", color:BLUE, fontSize:11, fontWeight:700, padding:"4px 10px", borderRadius:20 }}>{p.type}</span>
      <span style={{ position:"absolute", top:10, right:10, width:30, height:30, background:"rgba(255,255,255,.9)", borderRadius:"50%", display:"flex", alignItems:"center", justifyContent:"center", fontSize:14 }}>♡</span>
    </div>
    <div style={{ padding: 16 }}>
      <div style={{ fontWeight:700, fontSize:15, color:G[900], marginBottom:3 }}>{p.title}</div>
      <div style={{ fontSize:13, color:G[600], marginBottom:7 }}>📍 {p.loc}</div>
      <Stars n={p.stars}/> <span style={{ fontSize:12, color:G[400], marginLeft:4 }}>{p.reviews} avis</span>
      <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginTop:10 }}>
        <span style={{ fontSize:16, fontWeight:700, color:BLUE }}>
          {p.price.toLocaleString()} DA <span style={{ fontSize:12, fontWeight:400, color:G[600] }}>/ nuit</span>
        </span>
        <Btn style={{ padding:"7px 14px", fontSize:12 }} onClick={e => { e.stopPropagation(); onView(); }}>Réserver</Btn>
      </div>
    </div>
  </div>
);

// ─── Language Switcher ────────────────────────────────────────────────────────
const LANGS = [
  { code:"fr", label:"Français", flag:"🇫🇷" },
  { code:"en", label:"English",  flag:"🇬🇧" },
];

const LangSwitcher = ({ lang, setLang }) => {
  const [open, setOpen] = useState(false);
  const current = LANGS.find(l => l.code === lang);
  return (
    <div style={{ position:"relative" }}>
      <button
        onClick={() => setOpen(o => !o)}
        style={{
          display:"flex", alignItems:"center", gap:7,
          background:"#fff", border:`1.5px solid ${G[200]}`,
          borderRadius:20, padding:"6px 12px",
          fontSize:13, fontWeight:600, cursor:"pointer",
          fontFamily:SANS, color:G[800],
          boxShadow:"0 1px 3px rgba(0,0,0,.06)",
        }}
      >
        <span style={{ fontSize:22, lineHeight:1 }}>{current.flag}</span>
        <span>{current.label}</span>
        <span style={{ fontSize:10, color:G[400], marginLeft:2 }}>{open ? "▲" : "▼"}</span>
      </button>

      {open && (
        <>
          <div onClick={() => setOpen(false)} style={{ position:"fixed", inset:0, zIndex:150 }}/>
          <div style={{
            position:"absolute", top:"calc(100% + 8px)", right:0,
            background:"#fff", border:`1px solid ${G[200]}`,
            borderRadius:10, boxShadow:"0 6px 20px rgba(0,0,0,.12)",
            overflow:"hidden", minWidth:150, zIndex:200,
          }}>
            {LANGS.map(l => (
              <div
                key={l.code}
                onClick={() => { setLang(l.code); setOpen(false); }}
                style={{
                  display:"flex", alignItems:"center", gap:10,
                  padding:"11px 16px", cursor:"pointer", fontSize:14,
                  fontWeight:lang===l.code?700:400,
                  color:lang===l.code?BLUE:G[800],
                  background:lang===l.code?BLUE_LT:"#fff",
                }}
                onMouseOver={e => { if (lang!==l.code) e.currentTarget.style.background=G[50]; }}
                onMouseOut={e =>  { if (lang!==l.code) e.currentTarget.style.background="#fff"; }}
              >
                <span style={{ fontSize:22, lineHeight:1 }}>{l.flag}</span>
                <span>{l.label}</span>
                {lang===l.code && <span style={{ marginLeft:"auto", color:BLUE, fontSize:13 }}>✓</span>}
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

// ─── Layout ───────────────────────────────────────────────────────────────────
const Header = ({ page, setPage, lang, setLang }) => (
  <header style={{ background:"#fff", borderBottom:`1px solid ${G[200]}`, position:"sticky", top:0, zIndex:100, boxShadow:"0 1px 4px rgba(0,0,0,.06)" }}>
    <div style={{ maxWidth:1200, margin:"0 auto", padding:"0 24px", height:80, display:"flex", alignItems:"center", justifyContent:"space-between" }}>
      <img
        src="/logo_ayla.png"
        alt="AylaGuest"
        onClick={() => setPage("home")}
        style={{ height:72, objectFit:"contain", cursor:"pointer" }}
      />
      <nav style={{ display:"flex", alignItems:"center", gap:14 }}>
        {[["search","Logements"],["hotels","Hôtels"],["blog","Blog"],["about","À propos"],["contact","Contact"]].map(([id, label]) => (
          <span key={id} onClick={() => setPage(id)} style={{ fontSize:13, color:page===id?BLUE:G[600], fontWeight:page===id?700:400, cursor:"pointer" }}>{label}</span>
        ))}
        <span onClick={() => setPage("client")} style={{ fontSize:13, color:G[600], cursor:"pointer" }}>Mon compte</span>
        <Btn onClick={() => setPage("become")} style={{ borderRadius:20, padding:"8px 14px", fontSize:13 }}>Devenir hôte</Btn>
        <LangSwitcher lang={lang} setLang={setLang}/>
      </nav>
    </div>
  </header>
);

const Footer = ({ setPage }) => (
  <footer style={{ background:G[900], color:"#fff", padding:"56px 24px 28px" }}>
    <div style={{ maxWidth:1200, margin:"0 auto", display:"grid", gridTemplateColumns:"2fr 1fr 1fr 1fr", gap:48, paddingBottom:40, borderBottom:"1px solid rgba(255,255,255,.1)" }}>
      <div>
        <img
          src="/logo_ayla.PNG"
          alt="AylaGuest"
          style={{ height:60, objectFit:"contain", marginBottom:12, filter:"brightness(0) invert(1)" }}
        />
        <p style={{ fontSize:14, color:"rgba(255,255,255,.6)", lineHeight:1.7, marginBottom:16 }}>
          La plateforme de référence pour les locations courtes durées en Algérie. Confiance, simplicité, authenticité.
        </p>
        <div style={{ display:"flex", gap:10 }}>
          {["f","ig","in"].map(s => (
            <div key={s} style={{ width:34, height:34, borderRadius:"50%", background:"rgba(255,255,255,.1)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:12, fontWeight:700, cursor:"pointer" }}>{s}</div>
          ))}
        </div>
      </div>
      {[
        ["Voyageurs",[["search","Logements"],["client","Mon compte"],["contact","Support"]]],
        ["Hôtes",[["become","Devenir hôte"],["host","Espace hôte"]]],
        ["AylaGuest",[["about","À propos"],["blog","Blog"],["contact","Contact"]]],
      ].map(([heading, links]) => (
        <div key={heading}>
          <div style={{ fontWeight:700, fontSize:12, textTransform:"uppercase", letterSpacing:1, marginBottom:14, color:"rgba(255,255,255,.45)" }}>{heading}</div>
          <ul style={{ listStyle:"none" }}>
            {links.map(([id, label]) => (
              <li key={id} style={{ marginBottom:10 }}>
                <span onClick={() => setPage(id)} style={{ fontSize:14, color:"rgba(255,255,255,.7)", cursor:"pointer" }}>{label}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
    <div style={{ maxWidth:1200, margin:"24px auto 0", display:"flex", justifyContent:"space-between", fontSize:13, color:"rgba(255,255,255,.35)" }}>
      <span>© 2025 AylaGuest. Tous droits réservés.</span>
      <span>🇩🇿 Algérie · 🇫🇷 France</span>
    </div>
  </footer>
);

// ─── Search Bar (reused) ───────────────────────────────────────────────────────
const SearchBar = ({ onSearch, compact = false }) => (
  <div style={{
    background:"#fff", borderRadius:compact?12:20,
    padding:compact?"12px 20px":"18px 22px",
    display:"flex", alignItems:"center", gap:14,
    boxShadow:compact?`0 0 0 1px ${G[200]}`:"0 8px 24px rgba(0,0,0,.15)",
  }}>
    {[["Destination","Alger, Béjaia, Oran...","text"],["Arrivée","","date"],["Départ","","date"]].map(([label, ph, type], i) => (
      <div key={i} style={{ flex:1 }}>
        <label style={{ display:"block", fontSize:10, fontWeight:700, color:G[600], textTransform:"uppercase", letterSpacing:.8, marginBottom:3 }}>{label}</label>
        <input type={type} placeholder={ph} style={{ width:"100%", border:"none", outline:"none", fontSize:14, color:G[800], background:"transparent", fontFamily:SANS }}/>
      </div>
    ))}
    <div style={{ width:1, height:34, background:G[200] }}/>
    <div style={{ flex:1 }}>
      <label style={{ display:"block", fontSize:10, fontWeight:700, color:G[600], textTransform:"uppercase", letterSpacing:.8, marginBottom:3 }}>Voyageurs</label>
      <select style={{ width:"100%", border:"none", outline:"none", fontSize:14, color:G[800], background:"transparent", fontFamily:SANS }}>
        <option>2 voyageurs</option><option>1 voyageur</option><option>3–4 voyageurs</option>
      </select>
    </div>
    <button onClick={onSearch} style={{ background:BLUE, color:"#fff", border:"none", width:44, height:44, borderRadius:"50%", display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer", flexShrink:0 }}>
      <Search size={18} color="#fff"/>
    </button>
  </div>
);

// ─── Sidebar (Client & Host) ───────────────────────────────────────────────────
const Sidebar = ({ avatar, name, subtitle, tabs, activeTab, setTab, avatarColor = BLUE }) => (
  <div style={{ background:G[50], borderRight:`1px solid ${G[200]}`, padding:24, minWidth:220 }}>
    <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:28 }}>
      <div style={{ width:44, height:44, borderRadius:"50%", background:avatarColor, display:"flex", alignItems:"center", justifyContent:"center", color:"#fff", fontWeight:700, fontSize:16 }}>{avatar}</div>
      <div>
        <div style={{ fontWeight:700, fontSize:14 }}>{name}</div>
        <div style={{ fontSize:12, color:G[600] }}>{subtitle}</div>
      </div>
    </div>
    <ul style={{ listStyle:"none" }}>
      {tabs.map(([id, label]) => (
        <li key={id} style={{ marginBottom:3 }}>
          <div onClick={() => setTab(id)} style={{ padding:"10px 12px", borderRadius:8, fontSize:14, cursor:"pointer", color:activeTab===id?BLUE:G[600], background:activeTab===id?BLUE_LT:"transparent", fontWeight:activeTab===id?700:400 }}>
            {label}
          </div>
        </li>
      ))}
    </ul>
  </div>
);

// Data table component
const DataTable = ({ cols, rows }) => (
  <table style={{ width:"100%", borderCollapse:"collapse" }}>
    <thead>
      <tr style={{ background:G[50] }}>
        {cols.map(h => <th key={h} style={{ textAlign:"left", fontSize:11, fontWeight:700, color:G[600], textTransform:"uppercase", letterSpacing:.5, padding:"10px 20px" }}>{h}</th>)}
      </tr>
    </thead>
    <tbody>
      {rows.map((row, i) => (
        <tr key={i}>
          {row.map((cell, j) => (
            <td key={j} style={{ padding:"13px 20px", fontSize:14, color:j===0?G[900]:G[700], fontWeight:j===0?600:400, borderTop:`1px solid ${G[100]}` }}>{cell}</td>
          ))}
        </tr>
      ))}
    </tbody>
  </table>
);

const TableCard = ({ title, children }) => (
  <div style={{ background:"#fff", border:`1px solid ${G[200]}`, borderRadius:12, overflow:"hidden", marginBottom:22 }}>
    {title && <div style={{ padding:"16px 20px", borderBottom:`1px solid ${G[200]}` }}><h3 style={{ fontFamily:SERIF, fontSize:17, fontWeight:600 }}>{title}</h3></div>}
    {children}
  </div>
);

// ─── Home Page ────────────────────────────────────────────────────────────────
const HomePage = ({ setPage }) => (
  <div>
    {/* Hero */}
    <div style={{ background:`linear-gradient(135deg,${BLUE_DK},${BLUE})`, padding:"80px 24px", textAlign:"center" }}>
      <div style={{ maxWidth:720, margin:"0 auto" }}>
        <h1 style={{ fontFamily:SERIF, fontSize:48, fontWeight:700, color:"#fff", marginBottom:16, lineHeight:1.2 }}>
          Découvrez des logements exceptionnels en Algérie
        </h1>
        <p style={{ color:"rgba(255,255,255,.85)", fontSize:18, marginBottom:40 }}>
          Réservez des appartements, villas et hôtels uniques pour un séjour inoubliable.
        </p>
        <SearchBar onSearch={() => setPage("search")}/>
      </div>
    </div>

    {/* Featured Properties */}
    <div style={{ maxWidth:1200, margin:"0 auto", padding:"80px 24px" }}>
      <SectionHeader tag="À la une" title="Logements en vedette" sub="Des adresses soigneusement sélectionnées pour un séjour parfait."/>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:24 }}>
        {PROPS.map(p => <PropertyCard key={p.id} p={p} onView={() => setPage("property")}/>)}
      </div>
      <div style={{ textAlign:"center", marginTop:36 }}>
        <Btn variant="outline" onClick={() => setPage("search")}>Voir tous les logements</Btn>
      </div>
    </div>

    {/* Why AylaGuest */}
    <div style={{ background:G[50], padding:"80px 24px" }}>
      <div style={{ maxWidth:1200, margin:"0 auto" }}>
        <SectionHeader tag="Nos atouts" title="Pourquoi choisir AylaGuest ?" sub="La plateforme de référence pour voyager en Algérie en toute confiance."/>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:28 }}>
          {[
            [Shield,"Réservations Sécurisées","Chaque réservation est protégée par notre garantie. Paiement 100% sécurisé avec confirmation immédiate."],
            [CreditCard,"Paiement en Ligne","Réglez par carte, virement ou mobile payment. Stripe et PayPal acceptés."],
            [MessageSquare,"Support 24/7","Notre équipe répond à toute heure pour résoudre vos questions rapidement."],
          ].map(([Icon, title, desc], i) => (
            <div key={i} style={{ textAlign:"center", padding:"36px 24px", borderRadius:12, background:"#fff", border:`1px solid ${G[200]}` }}>
              <div style={{ width:60, height:60, background:BLUE_LT, borderRadius:"50%", display:"flex", alignItems:"center", justifyContent:"center", margin:"0 auto 16px" }}>
                <Icon size={26} color={BLUE}/>
              </div>
              <div style={{ fontFamily:SERIF, fontSize:19, fontWeight:600, color:G[900], marginBottom:8 }}>{title}</div>
              <p style={{ fontSize:14, color:G[600], lineHeight:1.7 }}>{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>

    {/* Testimonials */}
    <div style={{ maxWidth:1200, margin:"0 auto", padding:"80px 24px" }}>
      <SectionHeader tag="Témoignages" title="Ce que disent nos voyageurs"/>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:24 }}>
        {[
          {text:"Une expérience exceptionnelle ! Le logement était exactement comme présenté. Je recommande vivement AylaGuest.",name:"Sofia Amrani",loc:"Paris, France",av:"SA",c:BLUE,stars:5},
          {text:"Réservation simple et rapide, hôte très accueillant. La villa en Kabylie était magnifique. Je reviendrai !",name:"Karim Mansouri",loc:"Alger, Algérie",av:"KM",c:RED_C,stars:5},
          {text:"Service client irréprochable. Un problème résolu en moins d'une heure. Plateforme intuitive et logements de qualité.",name:"Damien Bertrand",loc:"Lyon, France",av:"DB",c:GREEN,stars:4},
        ].map((t, i) => (
          <div key={i} style={{ background:"#fff", border:`1px solid ${G[200]}`, borderRadius:12, padding:28 }}>
            <Stars n={t.stars}/><br/><br/>
            <p style={{ fontSize:14, color:G[600], lineHeight:1.8, fontStyle:"italic", marginBottom:20 }}>"{t.text}"</p>
            <div style={{ display:"flex", alignItems:"center", gap:12 }}>
              <div style={{ width:42, height:42, borderRadius:"50%", background:t.c, display:"flex", alignItems:"center", justifyContent:"center", fontSize:14, fontWeight:700, color:"#fff" }}>{t.av}</div>
              <div>
                <div style={{ fontWeight:700, fontSize:14, color:G[900] }}>{t.name}</div>
                <div style={{ fontSize:12, color:G[600] }}>{t.loc}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>

    {/* CTA Band */}
    <div style={{ background:BLUE, padding:"80px 24px", textAlign:"center" }}>
      <h2 style={{ fontFamily:SERIF, fontSize:34, fontWeight:700, color:"#fff", marginBottom:14 }}>Vous avez un logement à louer ?</h2>
      <p style={{ color:"rgba(255,255,255,.8)", fontSize:17, marginBottom:30 }}>Rejoignez des milliers de propriétaires qui génèrent des revenus supplémentaires.</p>
      <button onClick={() => setPage("become")} style={{ background:"#fff", color:BLUE, border:"none", padding:"14px 36px", borderRadius:30, fontSize:16, fontWeight:700, cursor:"pointer" }}>
        Devenir hôte — c'est gratuit
      </button>
    </div>
  </div>
);

// ─── Search Page ──────────────────────────────────────────────────────────────
const SearchPage = ({ setPage }) => (
  <div>
    <div style={{ background:G[50], padding:"16px 24px", borderBottom:`1px solid ${G[200]}` }}>
      <div style={{ maxWidth:900, margin:"0 auto" }}>
        <SearchBar onSearch={() => {}} compact/>
      </div>
    </div>

    <div style={{ display:"grid", gridTemplateColumns:"260px 1fr", minHeight:"75vh" }}>
      {/* Filters */}
      <div style={{ padding:24, borderRight:`1px solid ${G[200]}` }}>
        <h3 style={{ fontFamily:SERIF, fontSize:18, fontWeight:600, marginBottom:22 }}>Filtres</h3>

        <div style={{ marginBottom:24 }}>
          <div style={{ fontWeight:700, fontSize:14, marginBottom:10 }}>Prix / nuit (DA)</div>
          <div style={{ display:"flex", gap:8, overflow:"hidden" }}>
            <input defaultValue="5000" placeholder="Min" style={{ width:0, flex:1, minWidth:0, border:`1px solid ${G[200]}`, borderRadius:8, padding:"8px 10px", fontSize:14, outline:"none" }}/>
            <input defaultValue="50000" placeholder="Max" style={{ width:0, flex:1, minWidth:0, border:`1px solid ${G[200]}`, borderRadius:8, padding:"8px 10px", fontSize:14, outline:"none" }}/>
          </div>
        </div>

        <div style={{ marginBottom:24 }}>
          <div style={{ fontWeight:700, fontSize:14, marginBottom:10 }}>Type de logement</div>
          {["Appartement (14)","Villa (8)","Hôtel (6)","Riad (3)","Gîte rural (5)"].map((t, i) => (
            <label key={i} style={{ display:"flex", alignItems:"center", gap:8, marginBottom:7, fontSize:14, color:G[700], cursor:"pointer" }}>
              <input type="checkbox" defaultChecked={i < 2} style={{ accentColor:BLUE }}/> {t}
            </label>
          ))}
        </div>

        <div style={{ marginBottom:24 }}>
          <div style={{ fontWeight:700, fontSize:14, marginBottom:10 }}>Équipements</div>
          {["Wi-Fi","Piscine","Climatisation","Parking","Cuisine équipée"].map((t, i) => (
            <label key={i} style={{ display:"flex", alignItems:"center", gap:8, marginBottom:7, fontSize:14, color:G[700], cursor:"pointer" }}>
              <input type="checkbox" defaultChecked={i === 0} style={{ accentColor:BLUE }}/> {t}
            </label>
          ))}
        </div>

        <div style={{ marginBottom:28 }}>
          <div style={{ fontWeight:700, fontSize:14, marginBottom:10 }}>Note minimale</div>
          {["★★★★★ (5)","★★★★ (4+)","★★★ (3+)"].map((t, i) => (
            <label key={i} style={{ display:"flex", alignItems:"center", gap:8, marginBottom:7, fontSize:14, color:i===0?GOLD:G[700], cursor:"pointer" }}>
              <input type="radio" name="rating" defaultChecked={i === 0} style={{ accentColor:BLUE }}/> {t}
            </label>
          ))}
        </div>

        <Btn style={{ width:"100%" }}>Appliquer les filtres</Btn>
      </div>

      {/* Results */}
      <div style={{ padding:24 }}>
        <div style={{ background:"#E8EFF9", borderRadius:12, height:220, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", marginBottom:20, border:`1px solid ${G[200]}`, gap:6 }}>
          <MapPin size={28} color={BLUE}/>
          <span style={{ fontSize:14, color:BLUE, fontWeight:600 }}>Carte interactive Google Maps</span>
          <span style={{ fontSize:12, color:G[400] }}>Intégration disponible en production</span>
        </div>

        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:18 }}>
          <div style={{ fontSize:14, color:G[600] }}><strong>36 logements</strong> disponibles</div>
          <select style={{ border:`1px solid ${G[200]}`, borderRadius:8, padding:"6px 12px", fontSize:14 }}>
            <option>Trier : Pertinence</option><option>Prix croissant</option><option>Prix décroissant</option><option>Mieux notés</option>
          </select>
        </div>

        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:18 }}>
          {PROPS.map(p => <PropertyCard key={p.id} p={p} onView={() => setPage("property")} compact/>)}
        </div>
      </div>
    </div>
  </div>
);

// ─── Property Detail Page ──────────────────────────────────────────────────────
const PropertyPage = ({ setPage }) => (
  <div>
    {/* Breadcrumb */}
    <div style={{ maxWidth:1200, margin:"0 auto", padding:"16px 24px 0" }}>
      <div style={{ display:"flex", gap:6, fontSize:13, color:G[600], alignItems:"center" }}>
        <span onClick={() => setPage("home")} style={{ cursor:"pointer", color:BLUE }}>Accueil</span>
        <ChevronRight size={14}/><span onClick={() => setPage("search")} style={{ cursor:"pointer", color:BLUE }}>Alger</span>
        <ChevronRight size={14}/><span>Appartement vue mer</span>
      </div>
    </div>

    {/* Title */}
    <div style={{ maxWidth:1200, margin:"0 auto", padding:"14px 24px" }}>
      <h1 style={{ fontFamily:SERIF, fontSize:28, fontWeight:700, color:G[900], marginBottom:8 }}>Appartement Luxe Vue Mer — Alger Centre</h1>
      <div style={{ display:"flex", alignItems:"center", gap:12, fontSize:14, color:G[600] }}>
        <Stars n={5}/> <strong>4.9</strong>
        <span style={{ color:BLUE, textDecoration:"underline", cursor:"pointer" }}>42 avis</span>
        <span>·</span><MapPin size={14}/> <span>Alger-Centre, Alger</span>
      </div>
    </div>

    {/* Gallery */}
    <div style={{ maxWidth:1200, margin:"0 auto", padding:"0 24px 20px" }}>
      <div style={{ display:"grid", gridTemplateColumns:"2fr 1fr 1fr", gridTemplateRows:"185px 185px", gap:6, borderRadius:12, overflow:"hidden" }}>
        {[
          ["🏙️","linear-gradient(135deg,#2193b0,#6dd5ed)", true],
          ["🛋️","linear-gradient(135deg,#8360c3,#2ebf91)", false],
          ["🛏️","linear-gradient(135deg,#4facfe,#00f2fe)", false],
          ["🍳","linear-gradient(135deg,#f7971e,#ffd200)", false],
          ["🚿","linear-gradient(135deg,#ee0979,#ff6a00)", false],
        ].map(([icon, bg, span], i) => (
          <div key={i} style={{ background:bg, display:"flex", alignItems:"center", justifyContent:"center", fontSize:span?60:46, ...(span?{gridRow:"span 2"}:{}) }}>
            {icon}
          </div>
        ))}
      </div>
    </div>

    {/* Detail layout */}
    <div style={{ maxWidth:1200, margin:"0 auto", padding:"0 24px 60px", display:"grid", gridTemplateColumns:"1fr 350px", gap:48 }}>
      <div>
        {/* Host */}
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"20px 0", borderBottom:`1px solid ${G[200]}` }}>
          <div>
            <h2 style={{ fontFamily:SERIF, fontSize:20, fontWeight:600, marginBottom:4 }}>Hébergé par Nadia H.</h2>
            <p style={{ fontSize:14, color:G[600] }}>3 chambres · 1 salle de bain · 6 voyageurs max</p>
          </div>
          <div style={{ width:52, height:52, borderRadius:"50%", background:BLUE, display:"flex", alignItems:"center", justifyContent:"center", fontSize:18, fontWeight:700, color:"#fff" }}>N</div>
        </div>

        {/* Description */}
        <div style={{ padding:"20px 0", borderBottom:`1px solid ${G[200]}` }}>
          <h3 style={{ fontFamily:SERIF, fontSize:19, fontWeight:600, marginBottom:10 }}>Description</h3>
          <p style={{ fontSize:14, color:G[600], lineHeight:1.8 }}>Magnifique appartement en plein cœur d'Alger avec une vue panoramique sur la mer Méditerranée. Entièrement rénové, il offre un cadre moderne et élégant pour votre séjour. À 10 minutes à pied de la Casbah d'Alger, classée au patrimoine mondial de l'UNESCO.</p>
        </div>

        {/* Amenities */}
        <div style={{ padding:"20px 0", borderBottom:`1px solid ${G[200]}` }}>
          <h3 style={{ fontFamily:SERIF, fontSize:19, fontWeight:600, marginBottom:10 }}>Équipements</h3>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:10 }}>
            {["📶 Wi-Fi haut débit","❄️ Climatisation","📺 TV 4K","🍳 Cuisine équipée","🚗 Parking privé","🧺 Lave-linge","🌊 Vue mer","☀️ Terrasse privée","🔒 Coffre-fort"].map((a, i) => (
              <div key={i} style={{ fontSize:14, color:G[700] }}>{a}</div>
            ))}
          </div>
        </div>

        {/* Nearby */}
        <div style={{ padding:"20px 0", borderBottom:`1px solid ${G[200]}` }}>
          <h3 style={{ fontFamily:SERIF, fontSize:19, fontWeight:600, marginBottom:10 }}>À proximité</h3>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:8, fontSize:14, color:G[600] }}>
            <span>🏛️ Casbah d'Alger — 10 min</span><span>🍽️ Restaurant El Bahdja — 5 min</span>
            <span>🛍️ Centre commercial — 15 min</span><span>✈️ Aéroport — 45 min</span>
          </div>
        </div>

        {/* Reviews */}
        <div style={{ padding:"20px 0" }}>
          <h3 style={{ fontFamily:SERIF, fontSize:19, fontWeight:600, marginBottom:4 }}>Avis des voyageurs</h3>
          <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:18 }}>
            <span style={{ fontSize:32, fontWeight:700, color:G[900] }}>4.9</span>
            <Stars n={5}/><span style={{ fontSize:14, color:G[600] }}>42 avis</span>
          </div>
          {[
            {av:"KM",c:RED_C,name:"Karim M.",date:"Mars 2025",text:"Appartement superbe, exactement comme les photos. Vue époustouflante sur la baie. Je recommande à 100% !",s:5},
            {av:"SA",c:GREEN,name:"Sofia A.",date:"Fév 2025",text:"Emplacement idéal, logement propre. La terrasse avec vue sur mer est extraordinaire au coucher du soleil.",s:5},
          ].map((r, i) => (
            <div key={i} style={{ padding:"16px 0", borderTop:`1px solid ${G[200]}` }}>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:8 }}>
                <div style={{ display:"flex", alignItems:"center", gap:10 }}>
                  <div style={{ width:36, height:36, borderRadius:"50%", background:r.c, display:"flex", alignItems:"center", justifyContent:"center", color:"#fff", fontSize:12, fontWeight:700 }}>{r.av}</div>
                  <div><div style={{ fontWeight:700, fontSize:14 }}>{r.name}</div><div style={{ fontSize:12, color:G[600] }}>{r.date}</div></div>
                </div>
                <Stars n={r.s}/>
              </div>
              <p style={{ fontSize:14, color:G[600], lineHeight:1.7 }}>{r.text}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Booking Widget */}
      <div>
        <div style={{ background:"#fff", border:`1px solid ${G[200]}`, borderRadius:20, padding:26, position:"sticky", top:80, boxShadow:`0 8px 24px rgba(42,92,170,.15)` }}>
          <div style={{ fontSize:26, fontWeight:700, color:BLUE, marginBottom:4 }}>8 500 DA <span style={{ fontSize:14, fontWeight:400, color:G[600] }}>/ nuit</span></div>
          <Stars n={5}/> <span style={{ fontSize:13, color:G[600], marginLeft:4 }}>4.9 · 42 avis</span>

          <div style={{ border:`1px solid ${G[200]}`, borderRadius:8, overflow:"hidden", margin:"14px 0", display:"grid", gridTemplateColumns:"1fr 1fr" }}>
            {[["Arrivée","date"],["Départ","date"]].map(([label, type], i) => (
              <div key={i} style={{ padding:11, ...(i===0?{borderRight:`1px solid ${G[200]}`}:{}) }}>
                <label style={{ display:"block", fontSize:10, fontWeight:700, textTransform:"uppercase", letterSpacing:.8, color:G[600], marginBottom:3 }}>{label}</label>
                <input type={type} style={{ border:"none", outline:"none", fontSize:14, width:"100%", fontFamily:SANS }}/>
              </div>
            ))}
          </div>

          <div style={{ border:`1px solid ${G[200]}`, borderRadius:8, padding:11, marginBottom:14 }}>
            <label style={{ display:"block", fontSize:10, fontWeight:700, textTransform:"uppercase", letterSpacing:.8, color:G[600], marginBottom:3 }}>Voyageurs</label>
            <select style={{ border:"none", outline:"none", fontSize:14, width:"100%", background:"transparent", fontFamily:SANS }}><option>2 voyageurs</option><option>1 voyageur</option><option>3–4</option></select>
          </div>

          <Btn onClick={() => setPage("client")} style={{ width:"100%", padding:14, fontSize:16 }}>Réserver maintenant</Btn>

          <div style={{ borderTop:`1px solid ${G[200]}`, paddingTop:14, marginTop:12 }}>
            {[["8 500 DA × 3 nuits","25 500 DA"],["Frais de service","2 550 DA"],["Taxes","1 400 DA"]].map(([l, v], i) => (
              <div key={i} style={{ display:"flex", justifyContent:"space-between", fontSize:14, color:G[600], marginBottom:7 }}><span>{l}</span><span>{v}</span></div>
            ))}
            <div style={{ display:"flex", justifyContent:"space-between", fontSize:16, fontWeight:700, color:G[900], borderTop:`1px solid ${G[200]}`, paddingTop:11, marginTop:7 }}>
              <span>Total</span><span>29 450 DA</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

// ─── Chat Component (reused) ───────────────────────────────────────────────────
const ChatWindow = ({ contacts, messages, placeholder }) => {
  const [active, setActive] = useState(0);
  return (
    <div style={{ display:"grid", gridTemplateColumns:"250px 1fr", height:460, border:`1px solid ${G[200]}`, borderRadius:12, overflow:"hidden" }}>
      <div style={{ borderRight:`1px solid ${G[200]}`, overflowY:"auto" }}>
        {contacts.map((c, i) => (
          <div key={i} onClick={() => setActive(i)} style={{ padding:"13px 14px", borderBottom:`1px solid ${G[100]}`, cursor:"pointer", display:"flex", gap:10, background:active===i?BLUE_LT:"#fff" }}>
            <div style={{ width:36, height:36, borderRadius:"50%", background:c.color, display:"flex", alignItems:"center", justifyContent:"center", color:"#fff", fontSize:12, fontWeight:700, flexShrink:0 }}>{c.initials}</div>
            <div style={{ minWidth:0 }}>
              <div style={{ fontWeight:700, fontSize:14, color:G[900] }}>{c.name}</div>
              <div style={{ fontSize:12, color:G[600], overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{c.preview}</div>
            </div>
          </div>
        ))}
      </div>
      <div style={{ display:"flex", flexDirection:"column" }}>
        <div style={{ padding:"12px 16px", borderBottom:`1px solid ${G[200]}`, fontWeight:700, fontSize:14 }}>{contacts[active]?.name}</div>
        <div style={{ flex:1, padding:14, display:"flex", flexDirection:"column", gap:10, overflowY:"auto" }}>
          {messages.map((msg, i) => (
            <div key={i} style={{ alignSelf:msg.sent?"flex-end":"flex-start", maxWidth:"62%", background:msg.sent?BLUE:G[100], color:msg.sent?"#fff":G[800], padding:"9px 13px", borderRadius:14, fontSize:14, lineHeight:1.5, ...(msg.sent?{borderBottomRightRadius:3}:{borderBottomLeftRadius:3}) }}>{msg.text}</div>
          ))}
        </div>
        <div style={{ padding:10, borderTop:`1px solid ${G[200]}`, display:"flex", gap:8 }}>
          <input placeholder={placeholder} style={{ flex:1, border:`1px solid ${G[200]}`, borderRadius:20, padding:"8px 14px", fontSize:14, outline:"none", fontFamily:SANS }}/>
          <Btn style={{ padding:"8px 16px", fontSize:13, borderRadius:20 }}>Envoyer</Btn>
        </div>
      </div>
    </div>
  );
};

// ─── Client Dashboard ──────────────────────────────────────────────────────────
const ClientPage = ({ setPage }) => {
  const [tab, setTab] = useState("reservations");
  const CLIENT_MESSAGES = [
    { initials:"N", color:BLUE, name:"Nadia (Hôtesse)", preview:"Votre appartement est prêt..." },
    { initials:"K", color:GREEN, name:"Karim (Hôte)", preview:"Le code est le 4521..." },
    { initials:"S", color:RED_C, name:"Support AylaGuest", preview:"Votre remboursement..." },
  ];
  const CHAT_MSGS = [
    {text:"Bonjour ! Votre appartement est prêt pour le 15 mai. 🏠",sent:false},
    {text:"Merci ! À quelle heure puis-je récupérer les clés ?",sent:true},
    {text:"Le check-in est possible à partir de 14h. Je vous enverrai le code la veille.",sent:false},
    {text:"Parfait, nous arriverons vers 16h. Merci !",sent:true},
  ];

  return (
    <div style={{ display:"grid", gridTemplateColumns:"220px 1fr", minHeight:"80vh" }}>
      <Sidebar avatar="SA" name="Sofia Amrani" subtitle="Voyageur vérifié ✓"
        tabs={[["reservations","📅 Mes réservations"],["messages","💬 Messages"],["profile","👤 Mon profil"],["support","❓ Support"]]}
        activeTab={tab} setTab={setTab}
      />
      <div style={{ padding:32 }}>
        {tab === "reservations" && (
          <div>
            <h2 style={{ fontFamily:SERIF, fontSize:26, fontWeight:700, marginBottom:22 }}>Mes Réservations</h2>
            <TableCard title="Réservations actives">
              <DataTable
                cols={["Logement","Dates","Montant","Statut",""]}
                rows={CLIENT_RESERVATIONS.map(r => [r.label, r.dates, r.amount, <StatusBadge s={r.status}/>, <Btn style={{padding:"5px 12px",fontSize:12}} onClick={() => setPage("property")}>Voir</Btn>])}
              />
            </TableCard>
          </div>
        )}

        {tab === "messages" && (
          <div>
            <h2 style={{ fontFamily:SERIF, fontSize:26, fontWeight:700, marginBottom:22 }}>Messages</h2>
            <ChatWindow contacts={CLIENT_MESSAGES} messages={CHAT_MSGS} placeholder="Écrire un message..."/>
          </div>
        )}

        {tab === "profile" && (
          <div>
            <h2 style={{ fontFamily:SERIF, fontSize:26, fontWeight:700, marginBottom:22 }}>Mon Profil</h2>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:22 }}>
              <TableCard title="Informations personnelles">
                <div style={{ padding:22 }}>
                  <div style={{ textAlign:"center", marginBottom:20 }}>
                    <div style={{ width:76, height:76, borderRadius:"50%", background:BLUE, display:"flex", alignItems:"center", justifyContent:"center", fontSize:26, fontWeight:700, color:"#fff", margin:"0 auto 10px" }}>SA</div>
                    <Btn variant="outline" style={{ fontSize:12, padding:"5px 14px" }}>Changer photo</Btn>
                  </div>
                  <FormInput label="Prénom" defaultValue="Sofia"/>
                  <FormInput label="Nom" defaultValue="Amrani"/>
                  <FormInput label="Email" type="email" defaultValue="sofia.amrani@email.com"/>
                  <FormInput label="Téléphone" defaultValue="+33 6 12 34 56 78"/>
                  <Btn style={{ width:"100%" }}>Sauvegarder</Btn>
                </div>
              </TableCard>
              <TableCard title="Paiement">
                <div style={{ padding:22 }}>
                  <div style={{ border:`1px solid ${G[200]}`, borderRadius:10, padding:14, display:"flex", alignItems:"center", gap:10, marginBottom:14 }}>
                    <span style={{ fontSize:22 }}>💳</span>
                    <div><div style={{ fontWeight:700, fontSize:14 }}>Visa •••• 4242</div><div style={{ fontSize:12, color:G[600] }}>Expire 12/2027</div></div>
                    <div style={{ marginLeft:"auto" }}><StatusBadge s="Confirmé"/></div>
                  </div>
                  <Btn variant="outline" style={{ width:"100%", marginBottom:10 }}>+ Ajouter une carte</Btn>
                  <Btn variant="outline" style={{ width:"100%" }}>💸 PayPal / Mobile Money</Btn>
                </div>
              </TableCard>
            </div>
          </div>
        )}

        {tab === "support" && (
          <div>
            <h2 style={{ fontFamily:SERIF, fontSize:26, fontWeight:700, marginBottom:22 }}>Support</h2>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:22 }}>
              <TableCard title="Créer un ticket">
                <div style={{ padding:22 }}>
                  <FormInput label="Sujet" type="select">
                    <option>Problème de réservation</option><option>Remboursement</option><option>Problème avec l'hôte</option>
                  </FormInput>
                  <FormInput label="Description" type="textarea" rows={5} placeholder="Décrivez votre problème..."/>
                  <Btn style={{ width:"100%" }}>Envoyer le ticket</Btn>
                </div>
              </TableCard>
              <TableCard title="Contact direct">
                <div style={{ padding:22, display:"flex", flexDirection:"column", gap:12 }}>
                  {[["💬","Chat en direct","Réponse en moins de 5 min",true],["📧","Email","support@aylaguest.com",false],["📞","Téléphone 24/7","+213 23 45 67 89",false]].map(([icon, t, s, hi], i) => (
                    <div key={i} style={{ display:"flex", alignItems:"center", gap:12, padding:14, background:hi?BLUE_LT:"#fff", border:hi?"none":`1px solid ${G[200]}`, borderRadius:10 }}>
                      <span style={{ fontSize:20 }}>{icon}</span>
                      <div>
                        <div style={{ fontWeight:700, fontSize:14, color:hi?BLUE:G[900] }}>{t}</div>
                        <div style={{ fontSize:12, color:G[600] }}>{s}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </TableCard>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// ─── Host Dashboard ────────────────────────────────────────────────────────────
const HostPage = () => {
  const [tab, setTab] = useState("dashboard");
  const HOST_MESSAGES = [
    { initials:"SA", color:BLUE, name:"Sofia Amrani", preview:"Merci ! Vers 16h..." },
    { initials:"DB", color:GREEN, name:"Damien Bertrand", preview:"Y a-t-il un parking ?" },
  ];
  const HOST_CHAT = [
    {text:"Bonjour Sofia ! Votre appartement est prêt pour le 15 mai. 🏠",sent:true},
    {text:"Merci ! À quelle heure les clés ?",sent:false},
    {text:"Check-in à partir de 14h. Je vous enverrai le code la veille.",sent:true},
    {text:"Parfait, nous arriverons vers 16h !",sent:false},
  ];

  return (
    <div style={{ display:"grid", gridTemplateColumns:"220px 1fr", minHeight:"80vh" }}>
      <Sidebar avatar="N" name="Nadia Hamdani" subtitle="Hôte Superstar ⭐" avatarColor={GREEN}
        tabs={[["dashboard","📊 Tableau de bord"],["reservations","📅 Réservations"],["properties","🏠 Logements"],["messages","💬 Messages"],["stats","📈 Rapports"]]}
        activeTab={tab} setTab={setTab}
      />
      <div style={{ padding:32 }}>
        {tab === "dashboard" && (
          <div>
            <h2 style={{ fontFamily:SERIF, fontSize:26, fontWeight:700, marginBottom:22 }}>Tableau de bord</h2>
            <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:14, marginBottom:24 }}>
              {[["Revenus ce mois","142 500 DA","↑ +18%"],["Réservations","24","↑ +6 ce mois"],["Taux d'occupation","87%","↑ +5%"],["Note moyenne","4.9 ★","42 avis"]].map(([l, v, c], i) => (
                <div key={i} style={{ background:"#fff", border:`1px solid ${G[200]}`, borderRadius:12, padding:18 }}>
                  <div style={{ fontSize:11, fontWeight:700, color:G[600], textTransform:"uppercase", letterSpacing:.5, marginBottom:6 }}>{l}</div>
                  <div style={{ fontFamily:SERIF, fontSize:24, fontWeight:700, color:G[900], marginBottom:3 }}>{v}</div>
                  <div style={{ fontSize:12, color:GREEN }}>{c}</div>
                </div>
              ))}
            </div>
            <TableCard title="Revenus 2025 (en milliers DA)">
              <div style={{ padding:22 }}>
                <ResponsiveContainer width="100%" height={180}>
                  <BarChart data={REV_DATA}>
                    <XAxis dataKey="m" fontSize={12} tickLine={false}/>
                    <YAxis fontSize={12} tickLine={false} axisLine={false}/>
                    <Tooltip formatter={v => [`${v}k DA`, "Revenus"]}/>
                    <Bar dataKey="v" fill={BLUE} radius={[4,4,0,0]}/>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </TableCard>
            <TableCard title="Arrivées cette semaine">
              <DataTable cols={["Voyageur","Logement","Dates","Montant","Statut"]}
                rows={HOST_RESERVATIONS.slice(0,3).map(r => [r.v, r.l, `${r.a}→${r.d}`, r.t, <StatusBadge s={r.s}/>])}
              />
            </TableCard>
          </div>
        )}

        {tab === "reservations" && (
          <div>
            <h2 style={{ fontFamily:SERIF, fontSize:26, fontWeight:700, marginBottom:22 }}>Gestion des réservations</h2>
            <TableCard>
              <DataTable cols={["Voyageur","Logement","Arrivée","Départ","Nuits","Total","Statut"]}
                rows={HOST_RESERVATIONS.map(r => [r.v, r.l, r.a, r.d, r.n, r.t, <StatusBadge s={r.s}/>])}
              />
            </TableCard>
          </div>
        )}

        {tab === "properties" && (
          <div>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:22 }}>
              <h2 style={{ fontFamily:SERIF, fontSize:26, fontWeight:700 }}>Mes logements</h2>
              <Btn style={{ display:"flex", alignItems:"center", gap:6 }}><Plus size={15}/>Ajouter</Btn>
            </div>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:20 }}>
              {PROPS.slice(0, 2).map(p => (
                <div key={p.id} style={{ borderRadius:12, overflow:"hidden", border:`1px solid ${G[200]}` }}>
                  <div style={{ height:140, position:"relative", overflow:"hidden" }}>
                    <img src={p.img} alt={p.title} style={{ width:"100%", height:"100%", objectFit:"cover", display:"block" }}/>
                  </div>
                  <div style={{ padding:16 }}>
                    <div style={{ fontWeight:700, fontSize:15, marginBottom:3 }}>{p.title}</div>
                    <div style={{ fontSize:13, color:G[600], marginBottom:6 }}>📍 {p.loc}</div>
                    <Stars n={p.stars}/> <span style={{ fontSize:12, color:G[400], marginLeft:4 }}>{p.reviews} avis</span>
                    <div style={{ display:"flex", gap:8, marginTop:10 }}>
                      <Btn style={{ padding:"7px 14px", fontSize:12, display:"flex", alignItems:"center", gap:4 }}><Edit2 size={12}/>Modifier</Btn>
                      <Btn variant="outline" style={{ padding:"7px 14px", fontSize:12, display:"flex", alignItems:"center", gap:4 }}><Calendar size={12}/>Calendrier</Btn>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === "messages" && (
          <div>
            <h2 style={{ fontFamily:SERIF, fontSize:26, fontWeight:700, marginBottom:22 }}>Messages voyageurs</h2>
            <ChatWindow contacts={HOST_MESSAGES} messages={HOST_CHAT} placeholder="Répondre..."/>
          </div>
        )}

        {tab === "stats" && (
          <div>
            <h2 style={{ fontFamily:SERIF, fontSize:26, fontWeight:700, marginBottom:22 }}>Rapports & Statistiques</h2>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:22 }}>
              <TableCard title="Revenus mensuels">
                <div style={{ padding:22 }}>
                  <ResponsiveContainer width="100%" height={180}>
                    <BarChart data={REV_DATA}>
                      <XAxis dataKey="m" fontSize={11} tickLine={false}/>
                      <YAxis fontSize={11} tickLine={false} axisLine={false}/>
                      <Tooltip/>
                      <Bar dataKey="v" fill={BLUE} radius={[4,4,0,0]}/>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </TableCard>
              <TableCard title="Origine des voyageurs">
                <div style={{ padding:22, display:"flex", flexDirection:"column", gap:14 }}>
                  {[["🇩🇿 Algérie","54%",BLUE],["🇫🇷 France","31%",GREEN],["🇧🇪 Belgique","8%",GOLD],["🌍 Autres","7%",G[400]]].map(([l, v, c], i) => (
                    <div key={i}>
                      <div style={{ display:"flex", justifyContent:"space-between", fontSize:13, marginBottom:5 }}><span>{l}</span><strong>{v}</strong></div>
                      <div style={{ height:7, background:G[100], borderRadius:4 }}>
                        <div style={{ width:v, height:"100%", background:c, borderRadius:4 }}/>
                      </div>
                    </div>
                  ))}
                </div>
              </TableCard>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// ─── Become Host Page ──────────────────────────────────────────────────────────
const BecomeHostPage = ({ setPage }) => (
  <div>
    <div style={{ background:`linear-gradient(135deg,${BLUE_DK},${BLUE})`, padding:"80px 24px", textAlign:"center" }}>
      <h1 style={{ fontFamily:SERIF, fontSize:40, fontWeight:700, color:"#fff", marginBottom:14 }}>Devenez hôte sur AylaGuest</h1>
      <p style={{ color:"rgba(255,255,255,.8)", fontSize:18, maxWidth:600, margin:"0 auto" }}>Gagnez un revenu supplémentaire en partageant votre logement avec des voyageurs du monde entier.</p>
    </div>

    <div style={{ maxWidth:1200, margin:"0 auto", padding:"80px 24px" }}>
      <SectionHeader tag="Vos avantages" title="Pourquoi devenir hôte ?"/>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:22, marginBottom:72 }}>
        {[["💰","Revenus supplémentaires","Les hôtes algérois gagnent en moyenne 85 000 DA/mois. Rentabilisez votre bien immobilier."],
          ["📱","Gestion simplifiée","Gérez réservations, calendrier et revenus depuis votre tableau de bord. Synchronisation automatique."],
          ["🛡️","Protection garantie","Chaque réservation est assurée. Notre programme de protection couvre jusqu'à 500 000 DA."],
        ].map(([icon, t, d], i) => (
          <div key={i} style={{ background:"#fff", border:`1px solid ${G[200]}`, borderRadius:12, padding:30, textAlign:"center" }}>
            <div style={{ fontSize:44, marginBottom:14 }}>{icon}</div>
            <div style={{ fontFamily:SERIF, fontSize:18, fontWeight:600, marginBottom:8 }}>{t}</div>
            <p style={{ fontSize:14, color:G[600], lineHeight:1.7 }}>{d}</p>
          </div>
        ))}
      </div>
    </div>

    <div style={{ background:G[50], padding:"60px 24px" }}>
      <SectionHeader tag="Inscription" title="Listez votre logement" sub="Remplissez le formulaire et notre équipe vous contactera sous 24h."/>
      <div style={{ maxWidth:640, margin:"0 auto", background:"#fff", border:`1px solid ${G[200]}`, borderRadius:20, padding:48 }}>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14 }}>
          <FormInput label="Prénom" placeholder="Votre prénom"/>
          <FormInput label="Nom" placeholder="Votre nom"/>
        </div>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14 }}>
          <FormInput label="Email" type="email" placeholder="email@exemple.com"/>
          <FormInput label="Téléphone" type="tel" placeholder="+213 XX XX XX XX"/>
        </div>
        <FormInput label="Type de logement" type="select">
          <option>Appartement</option><option>Villa</option><option>Hôtel / Résidence</option><option>Riad traditionnel</option><option>Gîte rural</option>
        </FormInput>
        <FormInput label="Localisation" placeholder="Ville, wilaya..."/>
        <FormInput label="Description du logement" type="textarea" rows={4} placeholder="Superficie, équipements, particularités..."/>
        <Btn style={{ width:"100%", padding:14, fontSize:16 }}>Soumettre ma demande</Btn>
        <p style={{ textAlign:"center", fontSize:13, color:G[600], marginTop:14 }}>
          📄 <span style={{ color:BLUE, cursor:"pointer" }}>Télécharger le guide — "Comment lister votre logement"</span>
        </p>
      </div>
    </div>
  </div>
);

// ─── About Page ────────────────────────────────────────────────────────────────
const AboutPage = () => (
  <div>
    <div style={{ background:BLUE_LT, padding:"80px 24px", textAlign:"center" }}>
      <div style={{ maxWidth:700, margin:"0 auto" }}>
        <Tag>Notre histoire</Tag>
        <h1 style={{ fontFamily:SERIF, fontSize:38, fontWeight:700, color:G[900], margin:"12px 0" }}>
          La plateforme qui réinvente le voyage en Algérie
        </h1>
        <p style={{ fontSize:17, color:G[600], lineHeight:1.7 }}>
          Fondée en 2024, AylaGuest connecte les voyageurs avec les joyaux cachés de l'Algérie, en toute confiance et simplicité.
        </p>
      </div>
    </div>

    <div style={{ maxWidth:1200, margin:"0 auto", padding:"80px 24px" }}>
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:60, alignItems:"center", marginBottom:80 }}>
        <div>
          <Tag>Notre mission</Tag>
          <h2 style={{ fontFamily:SERIF, fontSize:28, fontWeight:700, margin:"12px 0 18px" }}>Confiance · Simplicité · Authenticité</h2>
          <p style={{ fontSize:15, color:G[600], lineHeight:1.8, marginBottom:14 }}>AylaGuest est née de l'ambition de deux associés : rendre le voyage en Algérie aussi simple et sécurisé qu'ailleurs, tout en valorisant le patrimoine et l'hospitalité algérienne.</p>
          <p style={{ fontSize:15, color:G[600], lineHeight:1.8 }}>Chaque logement raconte une histoire, chaque voyageur mérite une expérience authentique.</p>
        </div>
        <div style={{ background:BLUE_LT, borderRadius:20, padding:36, display:"flex", flexDirection:"column", gap:20 }}>
          {[["500+","Logements référencés dans 48 wilayas"],["12k+","Voyageurs satisfaits depuis 2024"],["48","Wilayas couvertes en Algérie"],["4.8 ★","Note moyenne des logements"]].map(([n, d], i) => (
            <div key={i} style={{ display:"flex", alignItems:"center", gap:14 }}>
              <div style={{ fontFamily:SERIF, fontSize:34, fontWeight:700, color:BLUE, minWidth:80 }}>{n}</div>
              <div style={{ fontSize:14, color:G[600] }}>{d}</div>
            </div>
          ))}
        </div>
      </div>

      <SectionHeader tag="L'équipe" title="Les fondateurs"/>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:32, maxWidth:860, margin:"0 auto" }}>
        {[
          {av:"AG",c:BLUE,name:"Ayla Ghazi",role:"Co-fondatrice & CEO",bio:"Experte en hospitality avec 10 ans dans le tourisme algérien. Passionnée par le développement du tourisme local."},
          {av:"DB",c:RED_C,name:"Damien Bertrand",role:"Co-fondateur & CTO",bio:"Entrepreneur franco-algérien, spécialiste des plateformes digitales. A participé au développement de plusieurs startups."},
          {av:"MH",c:GREEN,name:"Manel Hadjar",role:"Directrice Opérations",bio:"Ancienne directrice d'hôtel. Supervise la qualité des logements et la satisfaction des clients."},
        ].map((t, i) => (
          <div key={i} style={{ textAlign:"center" }}>
            <div style={{ width:90, height:90, borderRadius:"50%", background:t.c, display:"flex", alignItems:"center", justifyContent:"center", fontSize:28, fontWeight:700, color:"#fff", margin:"0 auto 14px" }}>{t.av}</div>
            <div style={{ fontFamily:SERIF, fontSize:18, fontWeight:600 }}>{t.name}</div>
            <div style={{ fontSize:14, color:BLUE, marginBottom:8 }}>{t.role}</div>
            <p style={{ fontSize:14, color:G[600], lineHeight:1.7 }}>{t.bio}</p>
          </div>
        ))}
      </div>
    </div>
  </div>
);

// ─── Contact Page ──────────────────────────────────────────────────────────────
const ContactPage = () => (
  <div style={{ maxWidth:1200, margin:"0 auto", padding:"80px 24px" }}>
    <div style={{ textAlign:"center", marginBottom:56 }}>
      <Tag>Contact</Tag>
      <h2 style={{ fontFamily:SERIF, fontSize:34, fontWeight:700, margin:"12px 0" }}>Prenez contact avec nous</h2>
      <p style={{ fontSize:17, color:G[600] }}>Notre équipe répond sous 24h. Disponible 7j/7.</p>
    </div>

    <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:60 }}>
      <div>
        <h3 style={{ fontFamily:SERIF, fontSize:22, fontWeight:600, marginBottom:20 }}>Nous contacter</h3>
        {[["📧","contact@aylaguest.com"],["📞","+213 23 45 67 89"],["📍","Alger, Algérie — Paris, France"]].map(([icon, v], i) => (
          <div key={i} style={{ display:"flex", alignItems:"center", gap:12, marginBottom:14, fontSize:14, color:G[600] }}>
            <span style={{ fontSize:20 }}>{icon}</span>{v}
          </div>
        ))}

        <h3 style={{ fontFamily:SERIF, fontSize:20, fontWeight:600, margin:"28px 0 16px" }}>FAQ</h3>
        {[
          ["Comment fonctionne le paiement ?","Nous acceptons cartes bancaires (Visa, Mastercard), PayPal et virements. Paiement sécurisé SSL."],
          ["Peut-on annuler une réservation ?","Oui, selon la politique de l'hôte. Remboursement complet si annulation 72h avant l'arrivée."],
          ["Comment vérifier un logement ?","Chaque logement est vérifié par notre équipe. Hôtes identifiés, avis certifiés."],
          ["Proposez-vous des logements en France ?","Extension vers la France prévue pour 2026. Inscrivez-vous à notre newsletter."],
          ["Comment devenir hôte ?","Remplissez le formulaire sur la page \"Devenir hôte\". Notre équipe vous contacte sous 24h."],
        ].map(([q, a], i) => (
          <div key={i} style={{ marginBottom:14 }}>
            <div style={{ fontWeight:700, fontSize:14, color:G[900], marginBottom:5 }}>{q}</div>
            <div style={{ fontSize:14, color:G[600], lineHeight:1.7 }}>{a}</div>
          </div>
        ))}
      </div>

      <div style={{ background:"#fff", border:`1px solid ${G[200]}`, borderRadius:20, padding:36 }}>
        <h3 style={{ fontFamily:SERIF, fontSize:22, fontWeight:600, marginBottom:22 }}>Envoyer un message</h3>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14 }}>
          <FormInput label="Nom" placeholder="Votre nom"/>
          <FormInput label="Prénom" placeholder="Votre prénom"/>
        </div>
        <FormInput label="Email" type="email" placeholder="email@exemple.com"/>
        <FormInput label="Sujet" type="select">
          <option>Réservation</option><option>Problème technique</option><option>Devenir hôte</option><option>Autre</option>
        </FormInput>
        <FormInput label="Message" type="textarea" rows={5} placeholder="Votre message..."/>
        <Btn style={{ width:"100%", padding:14, fontSize:16 }}>Envoyer le message</Btn>
      </div>
    </div>
  </div>
);

// ─── Blog Page ─────────────────────────────────────────────────────────────────
const BlogPage = () => (
  <div style={{ maxWidth:1200, margin:"0 auto", padding:"80px 24px" }}>
    <SectionHeader tag="Blog" title="Inspirations & Conseils voyage" sub="Guides, destinations et conseils pour un voyage réussi en Algérie."/>
    <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:28 }}>
      {BLOG_POSTS.map((p, i) => (
        <div key={i} style={{ borderRadius:12, overflow:"hidden", border:`1px solid ${G[200]}`, cursor:"pointer", transition:"transform .15s", background:"#fff" }}
          onMouseOver={e => e.currentTarget.style.transform="translateY(-3px)"}
          onMouseOut={e => e.currentTarget.style.transform=""}
        >
          <div style={{ height:180, background:p.grad, display:"flex", alignItems:"center", justifyContent:"center", fontSize:52 }}>{p.icon}</div>
          <div style={{ padding:22 }}>
            <div style={{ fontSize:11, fontWeight:700, color:BLUE, textTransform:"uppercase", letterSpacing:1, marginBottom:6 }}>{p.cat}</div>
            <div style={{ fontFamily:SERIF, fontSize:18, fontWeight:600, color:G[900], marginBottom:8, lineHeight:1.4 }}>{p.title}</div>
            <p style={{ fontSize:13, color:G[600], lineHeight:1.7, marginBottom:14 }}>{p.ex}</p>
            <div style={{ fontSize:12, color:G[400] }}>{p.date} · {p.readTime} de lecture</div>
          </div>
        </div>
      ))}
    </div>
  </div>
);

// ─── Main App ──────────────────────────────────────────────────────────────────
export default function App() {
  const [page, setPage] = useState("home");
  const [lang, setLang] = useState("fr");

  useEffect(() => {
    // Load Google Fonts
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700&family=Lato:wght@300;400;700&display=swap";
    document.head.appendChild(link);

    // Global styles
    const style = document.createElement("style");
    style.textContent = `* { box-sizing: border-box; } body { margin: 0; font-family: 'Lato', system-ui, sans-serif; } input, select, textarea { font-family: inherit; }`;
    document.head.appendChild(style);
  }, []);

  const go = (p) => {
    setPage(p);
    setTimeout(() => window.scrollTo({ top: 0, behavior: "smooth" }), 10);
  };

  const pages = {
    home:     <HomePage setPage={go}/>,
    search:   <SearchPage setPage={go}/>,
    hotels:   <SearchPage setPage={go}/>,
    property: <PropertyPage setPage={go}/>,
    client:   <ClientPage setPage={go}/>,
    host:     <HostPage/>,
    become:   <BecomeHostPage setPage={go}/>,
    about:    <AboutPage/>,
    contact:  <ContactPage/>,
    blog:     <BlogPage/>,
  };

  return (
    <div style={{ minHeight:"100vh", fontFamily:SANS, color:G[800] }}>
      <Header page={page} setPage={go} lang={lang} setLang={setLang}/>
      {pages[page] || pages.home}
      <Footer setPage={go}/>
    </div>
  );
}
