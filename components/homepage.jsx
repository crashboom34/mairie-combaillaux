function HeroHome({ onNavigate }) {
  const [q, setQ] = React.useState("");
  const suggestions = ["Urbanisme","Cantine","Encombrants","État civil","Salle des fêtes"];
  return (
    <section style={{ position: "relative", background: "var(--ivoire)", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, zIndex: 0 }}>
        <Placeholder label="panorama du village depuis la route de murles" ratio="auto" tone="garrigue" style={{ height: "100%", borderRadius: 0 }}/>
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg,rgba(27,34,48,0.15) 0%,rgba(27,34,48,0.65) 70%,rgba(27,34,48,0.85) 100%)" }}/>
      </div>
      <div className="container-wide" style={{ position: "relative", zIndex: 1, padding: "88px 32px 64px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: 64, alignItems: "end", minHeight: 520 }}>
          <div>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 12, padding: "6px 14px", border: "1px solid rgba(246,241,232,0.3)", borderRadius: 999, color: "var(--creme)", fontFamily: "var(--mono)", fontSize: 11, letterSpacing: "0.14em", textTransform: "uppercase", marginBottom: 28, backdropFilter: "blur(8px)", background: "rgba(27,34,48,0.25)" }}>
              <span style={{ width: 6, height: 6, borderRadius: 999, background: "var(--soleil)" }}/>
              Commune de l'Hérault · 1 842 habitants
            </div>
            <h1 style={{ fontFamily: "var(--serif)", color: "var(--creme)", fontSize: "clamp(48px,6.2vw,96px)", lineHeight: 0.98, fontWeight: 400, letterSpacing: "-0.02em" }}>
              Combaillaux,<br/>
              <em style={{ fontStyle: "italic", color: "var(--soleil)" }}>un village</em><br/>
              qui s'accompagne.
            </h1>
            <p style={{ color: "rgba(246,241,232,0.82)", fontSize: 18, maxWidth: 520, marginTop: 28, lineHeight: 1.55 }}>Un portail clair pour vos démarches, l'actualité municipale et la vie associative. Tout ce dont vous avez besoin, en quelques clics.</p>
            <div style={{ marginTop: 40, background: "var(--creme)", borderRadius: 14, padding: 8, display: "flex", alignItems: "center", gap: 8, maxWidth: 620, boxShadow: "0 20px 60px -20px rgba(0,0,0,0.45)" }}>
              <div style={{ padding: "0 8px 0 14px", color: "var(--ardoise)" }}><Icon.Search/></div>
              <input value={q} onChange={e => setQ(e.target.value)} placeholder="Que cherchez-vous ? (carte d'identité, cantine, urbanisme…)" style={{ flex: 1, padding: "16px 4px", border: "none", outline: "none", fontSize: 15, background: "transparent", color: "var(--encre)", fontFamily: "var(--sans)" }}/>
              <button className="btn btn-primary" style={{ padding: "14px 22px" }}>Rechercher</button>
            </div>
            <div style={{ display: "flex", gap: 8, marginTop: 16, flexWrap: "wrap" }}>
              <span style={{ fontSize: 12, color: "rgba(246,241,232,0.55)", fontFamily: "var(--mono)", alignSelf: "center", marginRight: 4 }}>Populaire →</span>
              {suggestions.map(s => <button key={s} onClick={() => setQ(s)} style={{ padding: "6px 12px", border: "1px solid rgba(246,241,232,0.2)", borderRadius: 999, color: "rgba(246,241,232,0.8)", fontSize: 12.5, background: "rgba(27,34,48,0.35)", backdropFilter: "blur(4px)" }}>{s}</button>)}
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 14, paddingBottom: 8 }}>
            <div style={{ background: "var(--terracotta)", color: "var(--creme)", padding: "20px 22px", borderRadius: 12, display: "flex", gap: 16, alignItems: "flex-start" }}>
              <div style={{ width: 36, height: 36, borderRadius: 999, background: "rgba(246,241,232,0.18)", flexShrink: 0, display: "grid", placeItems: "center" }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M12 9v4m0 4h.01M10.3 3.86l-8 13.9A2 2 0 0 0 4 21h16a2 2 0 0 0 1.7-3.24l-8-13.9a2 2 0 0 0-3.4 0Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/></svg>
              </div>
              <div>
                <div style={{ fontFamily: "var(--mono)", fontSize: 10.5, letterSpacing: "0.14em", textTransform: "uppercase", opacity: 0.85 }}>Information · 18 avril</div>
                <div style={{ fontFamily: "var(--serif)", fontSize: 19, lineHeight: 1.3, marginTop: 6 }}>Travaux rue des Tilleuls<br/>circulation alternée jusqu'au 30 avril.</div>
                <a href="#" style={{ display: "inline-flex", alignItems: "center", gap: 6, marginTop: 12, fontSize: 13, borderBottom: "1px solid rgba(246,241,232,0.5)", paddingBottom: 2 }}>Lire l'info <Icon.Arrow/></a>
              </div>
            </div>
            <div style={{ background: "var(--creme)", padding: "20px 22px", borderRadius: 12, display: "grid", gridTemplateColumns: "auto 1fr auto", gap: 18, alignItems: "center" }}>
              <div style={{ fontFamily: "var(--serif)", fontSize: 38, lineHeight: 1 }}>14°</div>
              <div>
                <div style={{ fontSize: 13.5, fontWeight: 500 }}>Ciel clair, vent d'autan</div>
                <div style={{ fontSize: 12, color: "var(--ardoise)", marginTop: 2 }}>Combaillaux · maintenant</div>
              </div>
              <div style={{ fontFamily: "var(--mono)", fontSize: 11, color: "var(--ardoise)", textAlign: "right" }}><div>J+1 · 16°</div><div>J+2 · 18°</div></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function QuickAccess() {
  const items = [
    { icon: <Icon.Doc/>, label: "État civil", sub: "Actes, livret" },
    { icon: <Icon.Building/>, label: "Urbanisme", sub: "Permis, DP" },
    { icon: <Icon.Family/>, label: "Enfance", sub: "Écoles, cantine" },
    { icon: <Icon.Trash/>, label: "Déchets", sub: "Collecte, tri" },
    { icon: <Icon.Calendar/>, label: "Agenda", sub: "Événements" },
    { icon: <Icon.Heart/>, label: "CCAS", sub: "Solidarité" },
    { icon: <Icon.Leaf/>, label: "Environnement", sub: "Garrigue, eau" },
    { icon: <Icon.Bus/>, label: "Mobilité", sub: "Bus, covoit." },
  ];
  return (
    <section style={{ background: "var(--creme)", borderTop: "1px solid var(--trait-2)", borderBottom: "1px solid var(--trait-2)" }}>
      <div className="container-wide" style={{ padding: "28px 32px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(8,1fr)" }}>
          {items.map((it, i) => (
            <a key={it.label} href="#" style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 8, padding: "18px 20px", borderLeft: i === 0 ? "none" : "1px solid var(--trait-2)", transition: "background 160ms" }}
              onMouseOver={e => e.currentTarget.style.background = "var(--ivoire)"}
              onMouseOut={e => e.currentTarget.style.background = "transparent"}>
              <div style={{ color: "var(--terracotta)" }}>{it.icon}</div>
              <div style={{ fontSize: 14, fontWeight: 500, marginTop: 6 }}>{it.label}</div>
              <div style={{ fontSize: 12, color: "var(--ardoise)" }}>{it.sub}</div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function EditoSection() {
  return (
    <section className="section" style={{ background: "var(--ivoire)" }}>
      <div className="container-wide">
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1.2fr", gap: 72 }}>
          <div>
            <div className="eyebrow">— 01 · Mot du maire</div>
            <h2 style={{ fontSize: "clamp(32px,3.2vw,48px)", marginTop: 16, fontWeight: 400, lineHeight: 1.08 }}>
              <em style={{ fontStyle: "italic", color: "var(--terracotta)" }}>Un village</em> où l'on se parle, où l'on se connaît, où l'on agit.
            </h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 24, marginTop: 48, paddingTop: 32, borderTop: "1px solid var(--trait)" }}>
              {[{ n: "1 842", l: "habitants" },{ n: "6,2 km²", l: "superficie" },{ n: "118 m", l: "d'altitude" }].map(s => (
                <div key={s.l}>
                  <div style={{ fontFamily: "var(--serif)", fontSize: 34, fontWeight: 500, lineHeight: 1 }}>{s.n}</div>
                  <div style={{ fontFamily: "var(--mono)", fontSize: 11, color: "var(--ardoise)", letterSpacing: "0.1em", textTransform: "uppercase", marginTop: 6 }}>{s.l}</div>
                </div>
              ))}
            </div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "auto 1fr", gap: 32 }}>
            <Placeholder label="portrait · maire" ratio="3/4" tone="pierre" style={{ width: 180, borderRadius: 6 }}/>
            <div>
              <p style={{ fontSize: 17, lineHeight: 1.6, color: "var(--encre-2)" }}>Ce nouveau portail est pensé pour <strong style={{ color: "var(--encre)" }}>vous faciliter la vie</strong>&nbsp;: retrouver une information, faire une démarche, suivre les décisions du conseil, ou simplement découvrir ce qui anime le village cette semaine.</p>
              <p style={{ fontSize: 15, lineHeight: 1.7, color: "var(--encre-2)", marginTop: 16 }}>Nous voulons une commune accueillante, soucieuse de son patrimoine et de sa garrigue, et fière de ses associations.</p>
              <div style={{ marginTop: 28, display: "flex", alignItems: "center", gap: 14 }}>
                <div>
                  <div style={{ fontFamily: "var(--serif)", fontStyle: "italic", fontSize: 18 }}>Daniel Floutard</div>
                  <div style={{ fontFamily: "var(--mono)", fontSize: 11, color: "var(--ardoise)", letterSpacing: "0.08em", textTransform: "uppercase" }}>Maire de Combaillaux</div>
                </div>
                <div style={{ flex: 1, height: 1, background: "var(--trait)" }}/>
                <a href="#" className="lk">Équipe municipale <Icon.Arrow/></a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function NewsSection({ onNavigate }) {
  const news = [
    { t: "Budget 2026 adopté", d: "14 avril 2026", cat: "Conseil municipal", tone: "garrigue", ex: "Un budget primitif 2026 à 3,2 M€ sans hausse des taux communaux, avec un focus sur l'école, la voirie et la transition écologique." },
    { t: "Ouverture du jardin partagé des Combes", d: "08 avril 2026", cat: "Vie du village", tone: "terra", ex: "Rendez-vous samedi 3 mai à 10h pour inaugurer ensemble les 12 parcelles du nouveau jardin partagé." },
    { t: "Inscriptions scolaires 2026–2027", d: "02 avril 2026", cat: "Enfance", tone: "soleil", ex: "Les inscriptions pour l'école maternelle et élémentaire sont ouvertes jusqu'au 31 mai." },
  ];
  return (
    <section className="section" style={{ background: "var(--creme)", borderTop: "1px solid var(--trait-2)" }}>
      <div className="container-wide">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 40 }}>
          <div>
            <div className="eyebrow">— 02 · Actualité</div>
            <h2 style={{ fontSize: "clamp(32px,3.2vw,48px)", marginTop: 14, fontWeight: 400 }}>Ce qui fait vivre <em style={{ fontStyle: "italic", color: "var(--terracotta)" }}>le village</em>.</h2>
          </div>
          <button onClick={() => onNavigate("actu")} className="btn btn-ghost">Toutes les actualités <Icon.Arrow/></button>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr", gap: 24 }}>
          <a onClick={() => onNavigate("actu")} style={{ cursor: "pointer" }} className="card">
            <Placeholder label="conseil municipal" ratio="16/10" tone="garrigue" style={{ borderRadius: "8px 8px 0 0" }}/>
            <div style={{ padding: 28 }}>
              <div style={{ display: "flex", gap: 10, alignItems: "center" }}><span className="chip"><span className="chip-dot"/> {news[0].cat}</span><span style={{ fontFamily: "var(--mono)", fontSize: 11, color: "var(--ardoise)" }}>{news[0].d}</span></div>
              <h3 style={{ fontSize: 28, marginTop: 14, lineHeight: 1.15 }}>{news[0].t}</h3>
              <p style={{ fontSize: 15, color: "var(--encre-2)", marginTop: 12, lineHeight: 1.6 }}>{news[0].ex}</p>
              <span className="lk" style={{ marginTop: 18, display: "inline-flex" }}>Lire l'article <Icon.Arrow/></span>
            </div>
          </a>
          {news.slice(1).map(n => (
            <a key={n.t} onClick={() => onNavigate("actu")} style={{ cursor: "pointer" }} className="card">
              <Placeholder label={n.t.toLowerCase()} ratio="4/3" tone={n.tone} style={{ borderRadius: "8px 8px 0 0" }}/>
              <div style={{ padding: 22 }}>
                <span className="chip"><span className="chip-dot"/> {n.cat}</span>
                <h3 style={{ fontSize: 19, marginTop: 12, lineHeight: 1.2 }}>{n.t}</h3>
                <div style={{ fontFamily: "var(--mono)", fontSize: 11, color: "var(--ardoise)", marginTop: 10 }}>{n.d}</div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function DemarchesSection({ onNavigate }) {
  const cats = [
    { t: "État civil", items: ["Acte de naissance","Acte de mariage","Recensement citoyen","Livret de famille"], icon: <Icon.Doc/> },
    { t: "Urbanisme", items: ["Permis de construire","Déclaration préalable","Certificat d'urbanisme","Cadastre"], icon: <Icon.Building/> },
    { t: "Enfance & scolaire", items: ["Inscription école","Cantine et ALAE","Centre de loisirs","Transport scolaire"], icon: <Icon.Family/> },
    { t: "Vie quotidienne", items: ["Carte nationale d'identité","Passeport","Inscription électorale","Location de salle"], icon: <Icon.Heart/> },
  ];
  return (
    <section className="section" style={{ background: "var(--ivoire-2)" }}>
      <div className="container-wide">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 40 }}>
          <div>
            <div className="eyebrow">— 03 · Démarches</div>
            <h2 style={{ fontSize: "clamp(32px,3.2vw,48px)", marginTop: 14, fontWeight: 400 }}>Faire <em style={{ fontStyle: "italic", color: "var(--terracotta)" }}>en ligne</em>, ou prendre rendez-vous.</h2>
          </div>
          <button onClick={() => onNavigate("demarches")} className="btn btn-primary">Toutes les démarches <Icon.Arrow/></button>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 1, background: "var(--trait)", border: "1px solid var(--trait)", borderRadius: 12, overflow: "hidden" }}>
          {cats.map((c, i) => (
            <div key={c.t} style={{ background: "var(--creme)", padding: "28px 26px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingBottom: 18, borderBottom: "1px solid var(--trait-2)" }}>
                <div style={{ fontFamily: "var(--mono)", fontSize: 11, color: "var(--terracotta)", letterSpacing: "0.1em", textTransform: "uppercase" }}>{String(i+1).padStart(2,"0")}</div>
                <div style={{ width: 40, height: 40, borderRadius: 8, background: "var(--ivoire)", display: "grid", placeItems: "center" }}>{c.icon}</div>
              </div>
              <h3 style={{ fontSize: 22, marginTop: 18, lineHeight: 1.1 }}>{c.t}</h3>
              <ul style={{ listStyle: "none", padding: 0, margin: "20px 0 0" }}>
                {c.items.map((it, j) => (
                  <li key={it} style={{ borderTop: j === 0 ? "none" : "1px dashed var(--trait)", padding: "11px 0" }}>
                    <a href="#" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 14, color: "var(--encre-2)" }}>
                      <span>{it}</span><Icon.Arrow style={{ opacity: 0.4 }}/>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 32, background: "var(--encre)", color: "var(--creme)", padding: "30px 36px", borderRadius: 12, display: "grid", gridTemplateColumns: "1fr auto auto", alignItems: "center", gap: 28 }}>
          <div>
            <div style={{ fontFamily: "var(--mono)", fontSize: 11, letterSpacing: "0.14em", color: "var(--soleil)", textTransform: "uppercase" }}>Besoin d'un accompagnement ?</div>
            <div style={{ fontFamily: "var(--serif)", fontSize: 24, marginTop: 6, lineHeight: 1.25 }}>France Services &amp; accueil de la mairie sur rendez-vous, en moins de 48h.</div>
          </div>
          <button className="btn btn-accent">Prendre rendez-vous <Icon.Arrow/></button>
          <a href="#" style={{ fontSize: 13.5, color: "rgba(246,241,232,0.7)", borderBottom: "1px solid rgba(246,241,232,0.3)", paddingBottom: 2 }}>Ou appeler 04 67 67 10 11</a>
        </div>
      </div>
    </section>
  );
}

function AgendaSection({ onNavigate }) {
  const events = [
    { day: "26", mo: "AVR", t: "Marché des producteurs", sub: "Place de la Mairie · 9h–13h", cat: "Tradition", tone: "soleil" },
    { day: "03", mo: "MAI", t: "Inauguration du jardin partagé", sub: "Chemin des Combes · 10h", cat: "Vie locale", tone: "garrigue" },
    { day: "11", mo: "MAI", t: "Concert de printemps", sub: "École de musique · 19h", cat: "Culture", tone: "terra" },
    { day: "18", mo: "MAI", t: "Conseil municipal public", sub: "Salle du conseil · 20h", cat: "Conseil", tone: "nuit" },
    { day: "24", mo: "MAI", t: "Nettoyage de la garrigue", sub: "Parking nord · 9h", cat: "Environnement", tone: "garrigue" },
  ];
  return (
    <section className="section" style={{ background: "var(--encre)", color: "var(--creme)" }}>
      <div className="container-wide">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 40 }}>
          <div>
            <div className="eyebrow" style={{ color: "var(--soleil)" }}>— 04 · Agenda</div>
            <h2 style={{ color: "var(--creme)", fontSize: "clamp(32px,3.2vw,48px)", marginTop: 14, fontWeight: 400 }}>Le mois qui vient, <em style={{ fontStyle: "italic", color: "var(--soleil)" }}>à Combaillaux</em>.</h2>
          </div>
          <button onClick={() => onNavigate("agenda")} className="btn btn-ghost" style={{ borderColor: "rgba(246,241,232,0.3)", color: "var(--creme)" }}>Voir tout l'agenda <Icon.Arrow/></button>
        </div>
        {events.map((e, i) => (
          <a key={e.t} onClick={() => onNavigate("agenda")} style={{ display: "grid", gridTemplateColumns: "auto auto 1fr auto auto", gap: 32, alignItems: "center", padding: "28px 8px", borderTop: i === 0 ? "1px solid rgba(246,241,232,0.18)" : "1px solid rgba(246,241,232,0.1)", cursor: "pointer" }}>
            <div style={{ textAlign: "center", width: 70 }}>
              <div style={{ fontFamily: "var(--serif)", fontSize: 38, lineHeight: 1, fontWeight: 500 }}>{e.day}</div>
              <div style={{ fontFamily: "var(--mono)", fontSize: 10.5, letterSpacing: "0.12em", color: "var(--soleil)", marginTop: 2 }}>{e.mo}</div>
            </div>
            <Placeholder label="" ratio="1/1" tone={e.tone} style={{ borderRadius: 6, height: 44, width: 44 }}/>
            <div>
              <div style={{ fontFamily: "var(--serif)", fontSize: 22, lineHeight: 1.2 }}>{e.t}</div>
              <div style={{ fontSize: 13.5, color: "rgba(246,241,232,0.6)", marginTop: 4 }}>{e.sub}</div>
            </div>
            <span style={{ padding: "5px 11px", border: "1px solid rgba(246,241,232,0.25)", borderRadius: 999, fontFamily: "var(--mono)", fontSize: 10.5, letterSpacing: "0.1em", textTransform: "uppercase", color: "rgba(246,241,232,0.7)" }}>{e.cat}</span>
            <Icon.Arrow style={{ opacity: 0.5 }}/>
          </a>
        ))}
      </div>
    </section>
  );
}

function DocsSection() {
  const docs = [
    { t: "Compte rendu — Conseil du 14 avril 2026", s: "PDF · 320 Ko · 12 pages", cat: "Conseil" },
    { t: "Budget primitif 2026", s: "PDF · 1,8 Mo · 42 pages", cat: "Finances" },
    { t: "PLU — Plan Local d'Urbanisme", s: "Dossier complet · 8 documents", cat: "Urbanisme" },
    { t: "Bulletin municipal n°48", s: "PDF · 4,2 Mo · 28 pages", cat: "Communication" },
  ];
  return (
    <section className="section" style={{ background: "var(--ivoire)" }}>
      <div className="container-wide">
        <div style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: 64 }}>
          <div>
            <div className="eyebrow">— 05 · Transparence</div>
            <h2 style={{ fontSize: "clamp(28px,2.6vw,40px)", marginTop: 14, fontWeight: 400, lineHeight: 1.1 }}>Les documents <em style={{ fontStyle: "italic", color: "var(--terracotta)" }}>de la commune</em>.</h2>
            <p style={{ fontSize: 15, color: "var(--encre-2)", marginTop: 20, maxWidth: 360 }}>Comptes rendus, budgets, délibérations, bulletins municipaux — tous les documents officiels en accès libre.</p>
          </div>
          <div>
            {docs.map((d, i) => (
              <a key={d.t} href="#" style={{ display: "grid", gridTemplateColumns: "auto 1fr auto auto", gap: 24, alignItems: "center", padding: "22px 0", borderTop: i === 0 ? "1px solid var(--encre)" : "1px solid var(--trait)", cursor: "pointer" }}>
                <div style={{ width: 48, height: 48, borderRadius: 6, background: "var(--creme)", border: "1px solid var(--trait)", display: "grid", placeItems: "center" }}><Icon.Doc/></div>
                <div>
                  <div style={{ fontFamily: "var(--serif)", fontSize: 19, lineHeight: 1.25 }}>{d.t}</div>
                  <div style={{ fontSize: 12.5, color: "var(--ardoise)", marginTop: 4, fontFamily: "var(--mono)" }}>{d.s}</div>
                </div>
                <span className="chip">{d.cat}</span>
                <Icon.Download/>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function FinaleSection() {
  return (
    <section style={{ background: "var(--creme)", borderTop: "1px solid var(--trait-2)" }}>
      <div className="container-wide" style={{ padding: "72px 32px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 0 }}>
          <div style={{ borderRight: "1px solid var(--trait-2)", paddingRight: 56 }}>
            <div className="eyebrow">— 06 · Newsletter</div>
            <h2 style={{ fontSize: 32, marginTop: 14, fontWeight: 400, lineHeight: 1.15 }}>Recevez <em style={{ fontStyle: "italic", color: "var(--terracotta)" }}>le recap de la semaine</em> dans votre boîte mail, chaque vendredi.</h2>
            <form style={{ marginTop: 28, display: "flex", gap: 10, maxWidth: 480 }} onSubmit={e => e.preventDefault()}>
              <input placeholder="votre@email.fr" style={{ flex: 1, padding: "14px 18px", border: "1px solid var(--trait)", borderRadius: 8, fontSize: 14, background: "var(--creme)", outline: "none", fontFamily: "var(--sans)" }}/>
              <button className="btn btn-primary">S'inscrire</button>
            </form>
            <p style={{ fontSize: 12, color: "var(--ardoise)", marginTop: 14 }}>Désinscription en 1 clic. Jamais de publicité. Géré par la mairie.</p>
          </div>
          <div style={{ paddingLeft: 56 }}>
            <div className="eyebrow">— 07 · Contact</div>
            <h2 style={{ fontSize: 32, marginTop: 14, fontWeight: 400, lineHeight: 1.15 }}>Une question&nbsp;? <em style={{ fontStyle: "italic", color: "var(--terracotta)" }}>Écrivez-nous.</em></h2>
            <div style={{ marginTop: 28, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
              <a href="#" style={{ display: "flex", gap: 14, padding: "18px 20px", border: "1px solid var(--trait)", borderRadius: 10, alignItems: "center" }}>
                <Icon.Phone/><div><div style={{ fontSize: 13, color: "var(--ardoise)" }}>Téléphone</div><div style={{ fontFamily: "var(--serif)", fontSize: 18 }}>04 67 67 10 11</div></div>
              </a>
              <a href="#" style={{ display: "flex", gap: 14, padding: "18px 20px", border: "1px solid var(--trait)", borderRadius: 10, alignItems: "center" }}>
                <Icon.Mail/><div><div style={{ fontSize: 13, color: "var(--ardoise)" }}>Mail</div><div style={{ fontFamily: "var(--serif)", fontSize: 18 }}>contact@combaillaux.fr</div></div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function HomePage({ onNavigate }) {
  return <>
    <HeroHome onNavigate={onNavigate}/>
    <QuickAccess/>
    <EditoSection/>
    <NewsSection onNavigate={onNavigate}/>
    <DemarchesSection onNavigate={onNavigate}/>
    <AgendaSection onNavigate={onNavigate}/>
    <DocsSection/>
    <FinaleSection/>
  </>;
}

Object.assign(window, { HomePage });
