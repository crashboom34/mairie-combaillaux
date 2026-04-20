function PageHeader({ crumbs, title, subtitle }) {
  return (
    <section style={{ background: "var(--ivoire)", borderBottom: "1px solid var(--trait-2)" }}>
      <div className="container-wide" style={{ padding: "44px 32px 56px" }}>
        <div style={{ fontFamily: "var(--mono)", fontSize: 11, letterSpacing: "0.12em", color: "var(--ardoise)", textTransform: "uppercase", display: "flex", gap: 10 }}>
          {crumbs.map((c, i) => (
            <React.Fragment key={i}>
              <span style={i === crumbs.length-1 ? { color: "var(--terracotta)" } : {}}>{c}</span>
              {i < crumbs.length-1 && <span style={{ opacity: 0.4 }}>/</span>}
            </React.Fragment>
          ))}
        </div>
        <h1 style={{ fontFamily: "var(--serif)", fontSize: "clamp(40px,4.8vw,68px)", fontWeight: 400, lineHeight: 1.02, marginTop: 24 }}>{title}</h1>
        {subtitle && <p style={{ fontSize: 18, color: "var(--encre-2)", maxWidth: 700, marginTop: 20, lineHeight: 1.5 }}>{subtitle}</p>}
      </div>
    </section>
  );
}

function DemarchesPage() {
  const [tab, setTab] = React.useState("Toutes");
  const tabs = ["Toutes","État civil","Urbanisme","Enfance","Vie quotidienne","Associations"];
  const all = [
    { t: "Acte de naissance", c: "État civil", d: "Gratuit · 3–7 jours", online: true },
    { t: "Acte de mariage", c: "État civil", d: "Gratuit · 3–7 jours", online: true },
    { t: "Recensement citoyen", c: "État civil", d: "Obligatoire 16 ans", online: true },
    { t: "Livret de famille", c: "État civil", d: "Sur rendez-vous", online: false },
    { t: "Permis de construire", c: "Urbanisme", d: "Instruction 2–3 mois", online: true },
    { t: "Déclaration préalable", c: "Urbanisme", d: "Instruction 1 mois", online: true },
    { t: "Certificat d'urbanisme", c: "Urbanisme", d: "Délai 1 mois", online: true },
    { t: "Consultation cadastre", c: "Urbanisme", d: "Accueil libre", online: false },
    { t: "Inscription école", c: "Enfance", d: "Jusqu'au 31 mai", online: true },
    { t: "Cantine · portail famille", c: "Enfance", d: "Réservation", online: true },
    { t: "Centre de loisirs", c: "Enfance", d: "Vacances scolaires", online: true },
    { t: "Carte d'identité", c: "Vie quotidienne", d: "Mairie de Grabels", online: false },
    { t: "Passeport", c: "Vie quotidienne", d: "Mairie de Grabels", online: false },
    { t: "Inscription électorale", c: "Vie quotidienne", d: "Avant le 31 déc.", online: true },
    { t: "Location salle des fêtes", c: "Vie quotidienne", d: "Sur demande", online: false },
    { t: "Subvention associative", c: "Associations", d: "Dossier · mars", online: true },
  ];
  const list = tab === "Toutes" ? all : all.filter(d => d.c === tab);
  return <>
    <PageHeader crumbs={["Accueil","Démarches"]} title={<>Toutes les démarches, <em style={{ fontStyle:"italic", color:"var(--terracotta)" }}>en un endroit</em>.</>} subtitle="Faire en ligne quand c'est possible, en mairie sinon."/>
    <section className="section-sm" style={{ background:"var(--creme)" }}>
      <div className="container-wide">
        <div style={{ display:"flex", gap:6, marginBottom:28, paddingBottom:18, borderBottom:"1px solid var(--trait-2)", overflowX:"auto" }}>
          {tabs.map(t => <button key={t} onClick={() => setTab(t)} style={{ padding:"10px 18px", fontSize:13.5, fontWeight:500, color:tab===t?"var(--creme)":"var(--encre)", background:tab===t?"var(--encre)":"transparent", border:tab===t?"1px solid var(--encre)":"1px solid var(--trait)", borderRadius:999, whiteSpace:"nowrap" }}>{t}</button>)}
          <div style={{ flex:1 }}/>
          <span style={{ fontFamily:"var(--mono)", fontSize:11, color:"var(--ardoise)" }}>{list.length} DÉMARCHES</span>
        </div>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:14 }}>
          {list.map(d => (
            <a key={d.t} href="#" className="card" style={{ padding:22, display:"flex", flexDirection:"column", gap:12, borderRadius:10 }}>
              <div style={{ display:"flex", justifyContent:"space-between" }}>
                <span className="chip">{d.c}</span>
                <span style={{ fontFamily:"var(--mono)", fontSize:10.5, letterSpacing:"0.1em", textTransform:"uppercase", color:d.online?"var(--garrigue)":"var(--ardoise)", display:"inline-flex", alignItems:"center", gap:6 }}>
                  {d.online && <span style={{ width:6, height:6, borderRadius:999, background:"var(--garrigue)" }}/>}
                  {d.online?"En ligne":"En mairie"}
                </span>
              </div>
              <h3 style={{ fontSize:18, lineHeight:1.2 }}>{d.t}</h3>
              <div style={{ fontSize:13, color:"var(--ardoise)", marginTop:"auto" }}>{d.d}</div>
              <div style={{ paddingTop:14, borderTop:"1px dashed var(--trait)", fontSize:13, fontWeight:500 }}>{d.online?"Commencer →":"Voir détails →"}</div>
            </a>
          ))}
        </div>
      </div>
    </section>
  </>;
}

function ActualitePage() {
  return <>
    <section style={{ background:"var(--ivoire)" }}>
      <div className="container-wide" style={{ padding:"44px 32px 0" }}>
        <div style={{ fontFamily:"var(--mono)", fontSize:11, letterSpacing:"0.12em", color:"var(--ardoise)", textTransform:"uppercase", display:"flex", gap:10 }}>
          <span>Accueil</span><span style={{ opacity:0.4 }}>/</span><span>Actualité</span><span style={{ opacity:0.4 }}>/</span><span style={{ color:"var(--terracotta)" }}>Budget 2026</span>
        </div>
      </div>
    </section>
    <article>
      <div style={{ background:"var(--ivoire)" }}>
        <div className="container" style={{ maxWidth:880, padding:"40px 32px 56px" }}>
          <div style={{ display:"flex", gap:12, alignItems:"center", marginBottom:24 }}>
            <span className="chip"><span className="chip-dot"/> Conseil municipal</span>
            <span style={{ fontFamily:"var(--mono)", fontSize:11, color:"var(--ardoise)", letterSpacing:"0.08em", textTransform:"uppercase" }}>14 avril 2026 · 4 min de lecture</span>
          </div>
          <h1 style={{ fontFamily:"var(--serif)", fontSize:"clamp(40px,4.6vw,64px)", lineHeight:1.03, fontWeight:400 }}>Budget 2026 adopté&nbsp;: <em style={{ fontStyle:"italic", color:"var(--terracotta)" }}>l'école, la voirie, la garrigue.</em></h1>
          <p style={{ fontSize:20, color:"var(--encre-2)", marginTop:24, lineHeight:1.5, fontFamily:"var(--serif)" }}>Le conseil municipal a voté à l'unanimité le budget primitif 2026, maintenu à 3,2&nbsp;M€ sans hausse des taux communaux.</p>
        </div>
        <Placeholder label="salle du conseil · vote du budget" ratio="21/9" tone="nuit" style={{ borderRadius:0 }}/>
      </div>
      <div style={{ background:"var(--creme)" }}>
        <div className="container" style={{ maxWidth:880, padding:"64px 32px" }}>
          <div style={{ display:"grid", gridTemplateColumns:"220px 1fr", gap:64, alignItems:"start" }}>
            <aside style={{ position:"sticky", top:140 }}>
              <div style={{ fontFamily:"var(--mono)", fontSize:11, letterSpacing:"0.14em", textTransform:"uppercase", color:"var(--terracotta)" }}>Sommaire</div>
              <ul style={{ listStyle:"none", padding:0, margin:"18px 0 0", display:"flex", flexDirection:"column", gap:10, borderLeft:"1px solid var(--trait)", paddingLeft:16 }}>
                {["Vue d'ensemble","Fonctionnement","Investissement","Taux et fiscalité","Calendrier"].map((s,i) => <li key={s} style={{ fontSize:13.5, color:i===0?"var(--encre)":"var(--ardoise)", fontWeight:i===0?500:400 }}>{s}</li>)}
              </ul>
              <div style={{ marginTop:32, padding:18, border:"1px solid var(--trait)", borderRadius:8, background:"var(--ivoire)" }}>
                <div style={{ fontFamily:"var(--mono)", fontSize:10.5, letterSpacing:"0.14em", textTransform:"uppercase", color:"var(--ardoise)" }}>À télécharger</div>
                <a href="#" style={{ marginTop:10, display:"flex", gap:10, alignItems:"center", fontSize:13.5, fontWeight:500 }}><Icon.Doc/> Budget complet 2026.pdf</a>
              </div>
            </aside>
            <div style={{ fontSize:17, lineHeight:1.7, color:"var(--encre-2)", fontFamily:"var(--serif)" }}>
              <h2 style={{ fontSize:28, marginBottom:16 }}>Vue d'ensemble</h2>
              <p>Le budget primitif de la commune s'établit à <strong style={{ color:"var(--encre)" }}>3 196 000 €</strong>, réparti entre 2,1&nbsp;M€ de fonctionnement et 1,1&nbsp;M€ d'investissement.</p>
              <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:20, margin:"36px 0", padding:"32px 0", borderTop:"1px solid var(--trait)", borderBottom:"1px solid var(--trait)" }}>
                {[{ n:"3,2 M€",l:"Budget total" },{ n:"+0 %",l:"Hausse des taux" },{ n:"620 K€",l:"Investissement école" }].map(s => (
                  <div key={s.l}><div style={{ fontFamily:"var(--serif)", fontSize:30, fontWeight:500, color:"var(--encre)", lineHeight:1 }}>{s.n}</div><div style={{ fontFamily:"var(--mono)", fontSize:10.5, color:"var(--ardoise)", letterSpacing:"0.1em", textTransform:"uppercase", marginTop:6 }}>{s.l}</div></div>
                ))}
              </div>
              <blockquote style={{ margin:"36px 0", padding:"24px 28px", borderLeft:"3px solid var(--terracotta)", background:"var(--ivoire)", fontFamily:"var(--serif)", fontStyle:"italic", fontSize:20, color:"var(--encre)", lineHeight:1.4 }}>
                « Nous voulons investir dans ce qui compte pour les Combaillaudoises et les Combaillaudois&nbsp;: leurs enfants, leurs routes, leur environnement. »
                <div style={{ fontSize:13, color:"var(--ardoise)", marginTop:14, fontStyle:"normal", fontFamily:"var(--mono)" }}>— Daniel Floutard, Maire</div>
              </blockquote>
            </div>
          </div>
        </div>
      </div>
    </article>
  </>;
}

function ConseilPage() {
  const members = [
    { n:"Daniel Floutard", r:"Maire", d:"Élu en 2020" },
    { n:"Marie Combes", r:"1ère adjointe", d:"Urbanisme, travaux" },
    { n:"Pierre Arnaud", r:"2ème adjoint", d:"Finances" },
    { n:"Sylvie Boudou", r:"3ème adjointe", d:"Enfance, scolaire" },
    { n:"Jean-Luc Martin", r:"4ème adjoint", d:"Culture, associations" },
    { n:"Claire Rey", r:"5ème adjointe", d:"Environnement" },
  ];
  const seances = [
    { d:"14 avril 2026", t:"Vote du budget primitif", s:"12 délib." },
    { d:"18 mars 2026", t:"Débat d'orientation budgétaire", s:"8 délib." },
    { d:"22 février 2026", t:"Travaux école · marché public", s:"6 délib." },
    { d:"21 janvier 2026", t:"Séance ordinaire", s:"9 délib." },
  ];
  return <>
    <PageHeader crumbs={["Accueil","La commune","Conseil municipal"]} title={<>Conseil municipal &<br/><em style={{ fontStyle:"italic", color:"var(--terracotta)" }}>équipe</em> élue.</>} subtitle="15 conseillers municipaux élus pour 6 ans. Séances publiques tous les troisièmes mardis du mois à 20h."/>
    <section style={{ background:"var(--creme)", borderBottom:"1px solid var(--trait-2)" }}>
      <div className="container-wide">
        <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", borderTop:"1px solid var(--trait-2)" }}>
          {[{ n:"15",l:"conseillers" },{ n:"5",l:"adjoints" },{ n:"6 ans",l:"de mandat" },{ n:"12×/an",l:"séances" }].map((s,i) => (
            <div key={s.l} style={{ padding:"32px 28px", borderLeft:i===0?"none":"1px solid var(--trait-2)" }}>
              <div style={{ fontFamily:"var(--serif)", fontSize:44, lineHeight:1, fontWeight:500 }}>{s.n}</div>
              <div style={{ fontFamily:"var(--mono)", fontSize:11, color:"var(--ardoise)", letterSpacing:"0.12em", textTransform:"uppercase", marginTop:10 }}>{s.l}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
    <section className="section" style={{ background:"var(--ivoire)" }}>
      <div className="container-wide">
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:64 }}>
          <div>
            <div className="eyebrow">— Équipe municipale</div>
            <h2 style={{ fontSize:32, marginTop:14, fontWeight:400 }}>Les élus <em style={{ fontStyle:"italic", color:"var(--terracotta)" }}>de la commune</em>.</h2>
            <div style={{ marginTop:32, display:"grid", gridTemplateColumns:"repeat(2,1fr)", gap:12 }}>
              {members.map(m => (
                <div key={m.n} style={{ display:"flex", gap:14, padding:"14px 16px", background:"var(--creme)", border:"1px solid var(--trait-2)", borderRadius:8, alignItems:"center" }}>
                  <Placeholder label="" ratio="1/1" tone="pierre" style={{ width:48, height:48, borderRadius:999, flexShrink:0 }}/>
                  <div>
                    <div style={{ fontFamily:"var(--serif)", fontSize:16, lineHeight:1.2 }}>{m.n}</div>
                    <div style={{ fontSize:12, color:"var(--terracotta)", fontWeight:500, marginTop:2 }}>{m.r}</div>
                    <div style={{ fontSize:12, color:"var(--ardoise)", marginTop:1 }}>{m.d}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div>
            <div className="eyebrow">— Séances du conseil</div>
            <h2 style={{ fontSize:32, marginTop:14, fontWeight:400 }}>Comptes rendus <em style={{ fontStyle:"italic", color:"var(--terracotta)" }}>récents</em>.</h2>
            <div style={{ marginTop:32, display:"flex", flexDirection:"column" }}>
              {seances.map((se,i) => (
                <a key={se.d} href="#" style={{ display:"grid", gridTemplateColumns:"auto 1fr auto auto", gap:20, alignItems:"center", padding:"20px 0", borderTop:i===0?"1px solid var(--encre)":"1px solid var(--trait)" }}>
                  <div style={{ fontFamily:"var(--mono)", fontSize:11, letterSpacing:"0.08em", color:"var(--ardoise)", textTransform:"uppercase", width:140 }}>{se.d}</div>
                  <div style={{ fontFamily:"var(--serif)", fontSize:18 }}>{se.t}</div>
                  <span className="chip">{se.s}</span>
                  <Icon.Download/>
                </a>
              ))}
            </div>
            <div style={{ marginTop:32, padding:"24px 26px", background:"var(--terracotta)", color:"var(--creme)", borderRadius:10, display:"flex", gap:20, alignItems:"center" }}>
              <Icon.Calendar style={{ width:28, height:28 }}/>
              <div>
                <div style={{ fontFamily:"var(--mono)", fontSize:10.5, letterSpacing:"0.14em", textTransform:"uppercase", opacity:0.85 }}>Prochaine séance publique</div>
                <div style={{ fontFamily:"var(--serif)", fontSize:20, marginTop:4 }}>Mardi 18 mai 2026 — 20h, salle du conseil</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </>;
}

function AgendaPage() {
  const events = [
    { day:"26", mo:"AVR", t:"Marché des producteurs", sub:"Place de la Mairie · 9h–13h", cat:"Tradition", desc:"Maraîchers, fromagers et vignerons. Chaque samedi matin." },
    { day:"30", mo:"AVR", t:"Atelier compost", sub:"Jardin partagé · 14h", cat:"Environnement", desc:"Animé par le SIOM. Gratuit sur inscription." },
    { day:"03", mo:"MAI", t:"Inauguration du jardin partagé", sub:"Chemin des Combes · 10h", cat:"Vie locale", desc:"12 parcelles remises aux habitants. Verre de l'amitié." },
    { day:"08", mo:"MAI", t:"Cérémonie du 8 mai", sub:"Monument aux morts · 11h", cat:"Commémoration", desc:"Cérémonie officielle avec anciens combattants." },
    { day:"11", mo:"MAI", t:"Concert de printemps", sub:"École de musique · 19h", cat:"Culture", desc:"Élèves et professeurs de l'école intercommunale." },
    { day:"18", mo:"MAI", t:"Conseil municipal public", sub:"Salle du conseil · 20h", cat:"Conseil", desc:"Ordre du jour : subventions associatives, PLU." },
    { day:"24", mo:"MAI", t:"Nettoyage de la garrigue", sub:"Parking nord · 9h", cat:"Environnement", desc:"Opération citoyenne. Gants et sacs fournis." },
    { day:"31", mo:"MAI", t:"Fête des voisins", sub:"Dans toute la commune", cat:"Vie locale", desc:"Chaque rue organise sa soirée. Kits fournis par la mairie." },
  ];
  return <>
    <PageHeader crumbs={["Accueil","Culture & loisirs","Agenda"]} title={<>Tout ce qui se passe <em style={{ fontStyle:"italic", color:"var(--terracotta)" }}>à Combaillaux</em>.</>} subtitle="Marché, concerts, conseil municipal, rencontres associatives."/>
    <section className="section-sm" style={{ background:"var(--creme)" }}>
      <div className="container-wide">
        <div style={{ display:"flex", gap:8, marginBottom:28, flexWrap:"wrap" }}>
          {["Tout","Culture","Vie locale","Environnement","Conseil","Tradition","Commémoration"].map((t,i) => (
            <button key={t} style={{ padding:"9px 16px", fontSize:13, fontWeight:500, color:i===0?"var(--creme)":"var(--encre)", background:i===0?"var(--encre)":"transparent", border:i===0?"1px solid var(--encre)":"1px solid var(--trait)", borderRadius:999 }}>{t}</button>
          ))}
        </div>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(2,1fr)", gap:20 }}>
          {events.map(e => (
            <a key={e.t} href="#" className="card" style={{ display:"grid", gridTemplateColumns:"auto 1fr", borderRadius:10, overflow:"hidden" }}>
              <div style={{ padding:"26px 22px", background:"var(--ivoire)", borderRight:"1px solid var(--trait-2)", textAlign:"center", minWidth:110, display:"flex", flexDirection:"column", justifyContent:"center", alignItems:"center" }}>
                <div style={{ fontFamily:"var(--serif)", fontSize:44, lineHeight:1, fontWeight:500 }}>{e.day}</div>
                <div style={{ fontFamily:"var(--mono)", fontSize:11, letterSpacing:"0.14em", color:"var(--terracotta)", marginTop:6 }}>{e.mo}</div>
              </div>
              <div style={{ padding:"22px 24px" }}>
                <span className="chip">{e.cat}</span>
                <h3 style={{ fontSize:19, marginTop:8, lineHeight:1.2 }}>{e.t}</h3>
                <div style={{ fontSize:13, color:"var(--ardoise)", marginTop:5 }}>{e.sub}</div>
                <div style={{ fontSize:13.5, color:"var(--encre-2)", marginTop:10, lineHeight:1.55 }}>{e.desc}</div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  </>;
}

Object.assign(window, { DemarchesPage, ActualitePage, ConseilPage, AgendaPage });
