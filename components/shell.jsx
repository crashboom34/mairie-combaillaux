function Logo({ size = 44, dark = false }) {
  const stroke = dark ? "#F6F1E8" : "#1B2230";
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
      <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
        <path d="M8 14 L24 6 L40 14 V32 C40 38 33 43 24 44 C15 43 8 38 8 32 Z" stroke={stroke} strokeWidth="1.5" fill="none"/>
        <circle cx="24" cy="22" r="5" fill="#B8553A"/>
        <path d="M14 32 L20 26 L26 30 L34 22" stroke={stroke} strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
      <div style={{ lineHeight: 1.05 }}>
        <div style={{ fontFamily: "var(--mono)", fontSize: 9, letterSpacing: "0.18em", color: dark ? "var(--trait)" : "var(--ardoise)", textTransform: "uppercase", marginBottom: 2 }}>Commune de</div>
        <div style={{ fontFamily: "var(--serif)", fontSize: 20, fontWeight: 500, color: dark ? "var(--creme)" : "var(--encre)" }}>Combaillaux</div>
      </div>
    </div>
  );
}

const Icon = {
  Search: (p) => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" {...p}><circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.5"/><path d="M20 20L16 16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>,
  Arrow:  (p) => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" {...p}><path d="M5 12H19M19 12L13 6M19 12L13 18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  Phone:  (p) => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" {...p}><path d="M5 4h4l2 5-3 2a12 12 0 0 0 5 5l2-3 5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/></svg>,
  Mail:   (p) => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" {...p}><rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.5"/><path d="M3 7l9 6 9-6" stroke="currentColor" strokeWidth="1.5"/></svg>,
  Pin:    (p) => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" {...p}><path d="M12 22s7-6.5 7-12a7 7 0 1 0-14 0c0 5.5 7 12 7 12Z" stroke="currentColor" strokeWidth="1.5"/><circle cx="12" cy="10" r="2.5" stroke="currentColor" strokeWidth="1.5"/></svg>,
  Clock:  (p) => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" {...p}><circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5"/><path d="M12 7v5l3 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>,
  Calendar:(p)=> <svg width="18" height="18" viewBox="0 0 24 24" fill="none" {...p}><rect x="3" y="5" width="18" height="16" rx="2" stroke="currentColor" strokeWidth="1.5"/><path d="M3 10h18M8 3v4M16 3v4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>,
  Doc:    (p) => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" {...p}><path d="M7 3h7l5 5v13a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z" stroke="currentColor" strokeWidth="1.5"/><path d="M14 3v5h5M9 13h7M9 17h5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>,
  Family: (p) => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" {...p}><circle cx="8" cy="8" r="3" stroke="currentColor" strokeWidth="1.5"/><circle cx="17" cy="9" r="2.5" stroke="currentColor" strokeWidth="1.5"/><path d="M3 20c0-3 2-5 5-5s5 2 5 5M13 20c0-2.5 1.5-4 4-4s4 1.5 4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>,
  Leaf:   (p) => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" {...p}><path d="M5 19C5 11 11 5 20 5c0 9-6 15-14 15-1.5 0-2.5-.2-3.5-.5M5 19c2-5 6-9 11-11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  Building:(p)=> <svg width="18" height="18" viewBox="0 0 24 24" fill="none" {...p}><path d="M4 21V8l8-5 8 5v13" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/><path d="M9 21v-6h6v6M4 21h16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>,
  Heart:  (p) => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" {...p}><path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/></svg>,
  Trash:  (p) => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" {...p}><path d="M4 7h16M9 7V4h6v3M6 7l1 13a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1l1-13M10 11v6M14 11v6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>,
  Bus:    (p) => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" {...p}><rect x="4" y="4" width="16" height="13" rx="2" stroke="currentColor" strokeWidth="1.5"/><path d="M4 11h16M7 17v2M17 17v2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>,
  Download:(p)=> <svg width="16" height="16" viewBox="0 0 24 24" fill="none" {...p}><path d="M12 4v12m0 0l-4-4m4 4l4-4M4 20h16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>,
};

function Placeholder({ label = "photo", ratio = "16/9", tone = "garrigue", style = {} }) {
  const palettes = {
    garrigue: { bg: "#3E4E35", stripe: "#4A5D3A", fg: "#E4DFCF" },
    terra:    { bg: "#9B4A33", stripe: "#B8553A", fg: "#F6ECD9" },
    pierre:   { bg: "#D9CFBC", stripe: "#E8DFCC", fg: "#3B4556" },
    soleil:   { bg: "#C4872E", stripe: "#D99A3B", fg: "#2A1F0E" },
    nuit:     { bg: "#1B2230", stripe: "#2A3344", fg: "#E4DFCF" },
  };
  const c = palettes[tone] || palettes.garrigue;
  const id = "ph" + Math.random().toString(36).slice(2, 7);
  return (
    <div style={{ position: "relative", width: "100%", aspectRatio: ratio, background: c.bg, overflow: "hidden", borderRadius: 8, ...style }}>
      <svg width="100%" height="100%" style={{ position: "absolute", inset: 0 }} preserveAspectRatio="none">
        <defs><pattern id={id} width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="14" stroke={c.stripe} strokeWidth="10"/></pattern></defs>
        <rect width="100%" height="100%" fill={`url(#${id})`}/>
      </svg>
      <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "flex-end", padding: 16 }}>
        {label && <div style={{ fontFamily: "var(--mono)", fontSize: 11, letterSpacing: "0.08em", textTransform: "uppercase", background: "rgba(0,0,0,0.35)", color: c.fg, padding: "5px 10px", borderRadius: 4 }}>▸ {label}</div>}
      </div>
    </div>
  );
}

function TopBar() {
  return (
    <div style={{ background: "var(--encre)", color: "var(--creme)", fontSize: 12.5 }}>
      <div className="container-wide" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", height: 40 }}>
        <div style={{ display: "flex", gap: 22, alignItems: "center", color: "rgba(246,241,232,0.78)" }}>
          <span style={{ display: "inline-flex", gap: 8, alignItems: "center" }}><Icon.Pin/> 12 place de la Mairie, 34980 Combaillaux</span>
          <span style={{ opacity: 0.4 }}>·</span>
          <span style={{ display: "inline-flex", gap: 8, alignItems: "center" }}><Icon.Clock/> Lun–Ven 9h–12h / 14h–17h</span>
        </div>
        <div style={{ display: "flex", gap: 18, alignItems: "center" }}>
          <a href="#" style={{ display: "inline-flex", gap: 8, alignItems: "center", opacity: 0.78 }}><Icon.Phone/> 04 67 67 10 11</a>
          <span style={{ opacity: 0.3 }}>|</span>
          <a href="#" style={{ opacity: 0.78 }}>Espace élus</a>
          <span style={{ background: "var(--terracotta)", color: "var(--creme)", padding: "4px 10px", borderRadius: 4, fontWeight: 500, fontFamily: "var(--mono)", fontSize: 11 }}>FR · OC</span>
        </div>
      </div>
    </div>
  );
}

function MainNav({ onNavigate, current }) {
  const pages = [
    { id: "home", label: "Accueil" },
    { id: "demarches", label: "Démarches" },
    { id: "actu", label: "Actualité" },
    { id: "conseil", label: "Conseil municipal" },
    { id: "agenda", label: "Agenda" },
  ];
  return (
    <header style={{ background: "var(--creme)", borderBottom: "1px solid var(--trait-2)", position: "sticky", top: 0, zIndex: 40 }}>
      <div className="container-wide" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: 84, gap: 32 }}>
        <a onClick={() => onNavigate("home")} style={{ cursor: "pointer" }}><Logo/></a>
        <nav style={{ display: "flex", gap: 4 }}>
          {pages.map((p) => (
            <button key={p.id} onClick={() => onNavigate(p.id)} style={{ padding: "10px 16px", fontSize: 14, fontWeight: 500, color: current === p.id ? "var(--terracotta)" : "var(--encre)", borderBottom: current === p.id ? "2px solid var(--terracotta)" : "2px solid transparent", borderRadius: 0 }}>{p.label}</button>
          ))}
        </nav>
        <div style={{ display: "flex", gap: 12 }}>
          <button className="btn btn-ghost" style={{ padding: "10px 14px" }}><Icon.Search/> <span style={{ fontSize: 13 }}>Rechercher</span></button>
          <button className="btn btn-accent" onClick={() => onNavigate("demarches")}>Mes démarches <Icon.Arrow/></button>
        </div>
      </div>
      <div style={{ borderTop: "1px solid var(--trait-2)", background: "var(--ivoire)", fontSize: 12, color: "var(--ardoise)" }}>
        <div className="container-wide" style={{ display: "flex", gap: 24, height: 36, alignItems: "center", fontFamily: "var(--mono)", letterSpacing: "0.06em", textTransform: "uppercase" }}>
          <span style={{ color: "var(--terracotta)" }}>↳ accès rapides</span>
          {["Signaler un problème","Déchets & tri","Cantine scolaire","Inscription électorale","Location de salles","Bulletin municipal"].map(l => <a key={l} href="#">{l}</a>)}
        </div>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer style={{ background: "var(--encre)", color: "var(--creme)" }}>
      <div className="container-wide" style={{ padding: "72px 32px 0" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr 1fr 1fr 1fr", gap: 48, paddingBottom: 56 }}>
          <div>
            <Logo dark/>
            <p style={{ color: "rgba(246,241,232,0.6)", fontSize: 13.5, marginTop: 20, maxWidth: 280, lineHeight: 1.6 }}>Village de l'Hérault aux portes de Montpellier, entre garrigue, vignes et collines du Pic Saint-Loup.</p>
          </div>
          {[
            { t: "Mairie", links: ["12 place de la Mairie","34980 Combaillaux","04 67 67 10 11","contact@combaillaux.fr"] },
            { t: "Horaires", links: ["Lundi · 9h–12h / 14h–17h","Mardi · 9h–12h / 14h–17h","Mercredi · 9h–12h","Jeudi · 9h–12h / 14h–18h","Vendredi · 9h–12h"] },
            { t: "Navigation", links: ["La commune","Vie quotidienne","Démarches","Culture & loisirs","Agenda"] },
            { t: "Liens utiles", links: ["Service-public.fr","Préfecture de l'Hérault","Département 34","Montpellier Métropole"] },
          ].map((c) => (
            <div key={c.t}>
              <div style={{ fontFamily: "var(--mono)", fontSize: 11, letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--soleil)", marginBottom: 18 }}>{c.t}</div>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 10 }}>
                {c.links.map(l => <li key={l} style={{ fontSize: 13.5, color: "rgba(246,241,232,0.75)" }}><a href="#">{l}</a></li>)}
              </ul>
            </div>
          ))}
        </div>
        <div style={{ borderTop: "1px solid rgba(246,241,232,0.1)", padding: "22px 0 28px", display: "flex", justifyContent: "space-between", fontSize: 12, color: "rgba(246,241,232,0.5)", fontFamily: "var(--mono)", flexWrap: "wrap", gap: 12 }}>
          <div>© 2026 Commune de Combaillaux — Tous droits réservés</div>
          <div style={{ display: "flex", gap: 22 }}>
            <a href="#">Mentions légales</a><a href="#">Accessibilité</a><a href="#">Données personnelles</a><a href="#">Plan du site</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

Object.assign(window, { Logo, Icon, Placeholder, TopBar, MainNav, Footer });
