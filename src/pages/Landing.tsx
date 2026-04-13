import { useLocation } from "wouter";

const ARCHETYPES = [
  {
    code: "FV", name: "Future Visionary", color: "#1C3A70",
    profiles: [
      { sub: "FV-E", img: "/profiles/fv-e.png", name: "The Innovator", orientation: "Extrovert", desc: "Pioneers new paths and draws others into possibilities not yet seen." },
      { sub: "FV-I", img: "/profiles/fv-i.png", name: "The Dreamer",   orientation: "Introvert", desc: "Carries futures inside — vivid and detailed, already fully lived." },
    ],
  },
  {
    code: "WL", name: "Wise Leader", color: "#1B4332",
    profiles: [
      { sub: "WL-E", img: "/profiles/wl-e.png", name: "The Director",    orientation: "Extrovert", desc: "Steward of order in chaos — commands structure into form." },
      { sub: "WL-I", img: "/profiles/wl-i.png", name: "The Strategist",  orientation: "Introvert", desc: "The architect behind the throne — builds frameworks others lead from." },
    ],
  },
  {
    code: "PE", name: "Present Enthusiast", color: "#7D3C00",
    profiles: [
      { sub: "PE-E", img: "/profiles/pe-e.png", name: "The Adventurer",  orientation: "Extrovert", desc: "A living reminder that God is present in the dust of the road." },
      { sub: "PE-I", img: "/profiles/pe-i.png", name: "The Harmonizer",  orientation: "Introvert", desc: "A keeper of small holiness — finds God in the texture of bread." },
    ],
  },
  {
    code: "CT", name: "Catalyst", color: "#7B241C",
    profiles: [
      { sub: "CT-E", img: "/profiles/ct-e.png", name: "The Motivator",   orientation: "Extrovert", desc: "A spark thrown into dry wood — ignites transformation through advocacy." },
      { sub: "CT-I", img: "/profiles/ct-i.png", name: "The Thinker",     orientation: "Introvert", desc: "A detonator with a long fuse — ideas so sharp they cut slowly." },
    ],
  },
  {
    code: "DB", name: "Doubter", color: "#4A235A",
    profiles: [
      { sub: "DB-E", img: "/profiles/db-e.png", name: "The Analyst",     orientation: "Extrovert", desc: "Guardian of truth — refuses to accept what hasn't been tested." },
      { sub: "DB-I", img: "/profiles/db-i.png", name: "The Critic",      orientation: "Introvert", desc: "An inner guardian — processes scrutiny before speaking any verdict." },
    ],
  },
  {
    code: "SK", name: "Seeker", color: "#1A3E5C",
    profiles: [
      { sub: "SK-E", img: "/profiles/sk-e.png", name: "The Explorer",    orientation: "Extrovert", desc: "A royal prospector — hidden truth is inheritance worth digging for." },
      { sub: "SK-I", img: "/profiles/sk-i.png", name: "The Philosopher", orientation: "Introvert", desc: "A well dug to bedrock — deeper into the same vein until the source appears." },
    ],
  },
  {
    code: "IN", name: "The Inspired", color: "#512E5F",
    profiles: [
      { sub: "IN-E", img: "/profiles/in-e.png", name: "The Creator",     orientation: "Extrovert", desc: "A vessel of sacred making — translates the invisible into tangible form." },
      { sub: "IN-I", img: "/profiles/in-i.png", name: "The Visionary",   orientation: "Introvert", desc: "A deep cistern collecting rain — offers the world a finished form it was waiting for." },
    ],
  },
];

const PANELS = [
  { roman: "I",   name: "The Seal",           sub: "Identity",      desc: "Your archetype, profile code, and covenant scripture — the foundation of who God made you to be." },
  { roman: "II",  name: "The Tensions",        sub: "Sanctification", desc: "Where the Spirit presses against the flesh. Your shadow edges and formation challenges." },
  { roman: "III", name: "The Soul Map",        sub: "Cartography",   desc: "Five spiritual faculties scored and interpreted against your archetype's trait signature." },
  { roman: "IV",  name: "The Formation Word",  sub: "Prophecy",      desc: "The sentence God is writing in your formation right now — a directional word for this season." },
  { roman: "V",   name: "The Rhythm",          sub: "Liturgy",       desc: "How you recharge and deploy your gifting. Your introvert/extrovert spiritual energy cycle." },
];

const TRAITS = [
  { label: "Conscientiousness",  spiritual: "Spiritual Mind",    code: "C" },
  { label: "Hope",               spiritual: "Visionary Will",    code: "H" },
  { label: "Self-Discipline",    spiritual: "Governed Will",     code: "SD" },
  { label: "Emotional Stability",spiritual: "Stilled Heart",     code: "ES" },
  { label: "Social Competence",  spiritual: "Relational Self",   code: "SC" },
];

export default function Landing() {
  const [, navigate] = useLocation();

  return (
    <div style={{ fontFamily: "var(--font-body)", background: "var(--bg)", color: "var(--text)", minHeight: "100vh" }}>

      {/* ─── NAVIGATION ─── */}
      <header style={{ background: "var(--surface)", borderBottom: "1px solid var(--border)", position: "sticky", top: 0, zIndex: 50 }}>
        <div style={{ maxWidth: 1160, margin: "0 auto", padding: "0 24px", height: 60, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 32, height: 32, borderRadius: "50%", background: "var(--teal)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <span style={{ color: "#fff", fontSize: 11, fontWeight: 700, fontFamily: "var(--font-head)", letterSpacing: "0.05em" }}>R1</span>
            </div>
            <span style={{ fontFamily: "var(--font-head)", fontWeight: 700, fontSize: 16, letterSpacing: "-0.01em" }}>RASIT-1</span>
          </div>
          <nav style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <a href="#profiles" style={{ fontSize: 13, color: "var(--text-3)", textDecoration: "none", padding: "6px 12px" }}>Profiles</a>
            <a href="#how-it-works" style={{ fontSize: 13, color: "var(--text-3)", textDecoration: "none", padding: "6px 12px" }}>How It Works</a>
            <button
              onClick={() => navigate("/assessment")}
              style={{ height: 36, padding: "0 18px", background: "var(--teal)", color: "#fff", border: "none", borderRadius: "var(--r)", fontSize: 13, fontWeight: 600, cursor: "pointer", fontFamily: "var(--font-head)" }}
            >
              Begin Assessment
            </button>
          </nav>
        </div>
      </header>

      {/* ─── HERO ─── */}
      <section style={{ background: "var(--dark)", borderBottom: "1px solid var(--dark-border)" }}>
        <div style={{ maxWidth: 1160, margin: "0 auto", padding: "80px 24px 72px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr auto", gap: 64, alignItems: "center" }}>
            <div>
              <div className="chip chip-dark" style={{ marginBottom: 20 }}>
                Robert Allen Spiritual Identity Tool
              </div>
              <h1 style={{ fontFamily: "var(--font-head)", fontSize: "clamp(36px,5vw,56px)", fontWeight: 800, color: "var(--dark-text)", letterSpacing: "-0.03em", lineHeight: 1.1, marginBottom: 20, margin: "0 0 20px" }}>
                Discover the Identity<br />God Built Into You
              </h1>
              <p style={{ fontSize: 17, color: "var(--dark-text-2)", lineHeight: 1.7, maxWidth: 520, margin: "0 0 32px" }}>
                RASIT-1 measures five core spiritual traits — Conscientiousness, Hope, Self-Discipline, Emotional Stability, and Social Competence — to reveal your archetype and formation report.
              </p>
              <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                <button
                  onClick={() => navigate("/assessment")}
                  style={{ height: 48, padding: "0 28px", background: "var(--teal)", color: "#fff", border: "none", borderRadius: "var(--r)", fontSize: 15, fontWeight: 700, cursor: "pointer", fontFamily: "var(--font-head)" }}
                >
                  Take the Assessment — Free
                </button>
                <a href="#profiles"
                  style={{ height: 48, padding: "0 24px", background: "transparent", color: "var(--dark-text-2)", border: "1px solid var(--dark-border)", borderRadius: "var(--r)", fontSize: 14, fontWeight: 500, display: "flex", alignItems: "center", textDecoration: "none" }}
                >
                  Explore 14 Profiles →
                </a>
              </div>
              <p style={{ fontSize: 12, color: "var(--dark-text-2)", marginTop: 16, opacity: .55 }}>20 questions · 7–10 minutes · Full 5-panel profile report</p>
            </div>

            {/* Hero stats card */}
            <div style={{ background: "var(--dark-2)", border: "1px solid var(--dark-border)", borderRadius: "var(--r-xl)", padding: "28px 32px", minWidth: 240, display: "flex", flexDirection: "column", gap: 20 }}>
              {[
                { n: "20", label: "Questions" },
                { n: "7", label: "Archetypes" },
                { n: "14", label: "Subprofiles" },
                { n: "5",  label: "Report Panels" },
              ].map(item => (
                <div key={item.n}>
                  <div style={{ fontFamily: "var(--font-head)", fontSize: 36, fontWeight: 800, color: "var(--teal-mid)", letterSpacing: "-0.04em", lineHeight: 1 }}>{item.n}</div>
                  <div style={{ fontSize: 12, color: "var(--dark-text-2)", marginTop: 4, textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: 500 }}>{item.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── FIVE TRAITS STRIP ─── */}
      <section style={{ background: "var(--surface)", borderBottom: "1px solid var(--border)" }}>
        <div style={{ maxWidth: 1160, margin: "0 auto", padding: "0 24px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(5,1fr)", borderLeft: "1px solid var(--border)" }}>
            {TRAITS.map((t, i) => (
              <div key={i} style={{ padding: "20px 20px", borderRight: "1px solid var(--border)", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)" }}>
                <div style={{ width: 8, height: 8, borderRadius: "50%", background: "var(--teal)", marginBottom: 10 }} />
                <div style={{ fontFamily: "var(--font-head)", fontWeight: 700, fontSize: 13, marginBottom: 3 }}>{t.label}</div>
                <div style={{ fontSize: 11, color: "var(--teal)", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em" }}>{t.spiritual}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── HOW IT WORKS ─── */}
      <section id="how-it-works" style={{ maxWidth: 1160, margin: "0 auto", padding: "80px 24px" }}>
        <div style={{ marginBottom: 48 }}>
          <div className="chip" style={{ marginBottom: 14 }}>Methodology</div>
          <h2 style={{ fontFamily: "var(--font-head)", fontSize: 32, fontWeight: 800, letterSpacing: "-0.025em", marginBottom: 12 }}>How RASIT-1 Works</h2>
          <p style={{ fontSize: 15, color: "var(--text-3)", maxWidth: 560 }}>
            A proprietary scoring formula combines your five trait scores to calculate which of the 14 spiritual identity subprofiles best reflects your wiring.
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 1, background: "var(--border)", borderRadius: "var(--r-lg)", overflow: "hidden", border: "1px solid var(--border)" }}>
          {[
            { step: "01", title: "Answer 20 Questions", body: "One question per screen. Each question targets one of the five spiritual traits using a validated Likert scale from Strongly Disagree to Strongly Agree." },
            { step: "02", title: "Proprietary Scoring", body: "Your responses are computed through a multi-factor formula that weighs each trait, applies logarithmic and polynomial transformations, and determines I/E orientation." },
            { step: "03", title: "Receive Your Report", body: "A full 5-panel identity report: The Seal, Tensions, Soul Map, Formation Word, and Rhythm — downloadable as a formatted PDF." },
          ].map(item => (
            <div key={item.step} style={{ background: "var(--surface)", padding: "32px 28px" }}>
              <div style={{ fontFamily: "var(--font-head)", fontWeight: 800, fontSize: 12, color: "var(--teal)", letterSpacing: "0.1em", marginBottom: 14 }}>{item.step}</div>
              <h3 style={{ fontFamily: "var(--font-head)", fontWeight: 700, fontSize: 17, marginBottom: 10, letterSpacing: "-0.01em" }}>{item.title}</h3>
              <p style={{ fontSize: 13, color: "var(--text-3)", lineHeight: 1.65 }}>{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ─── FIVE PANELS ─── */}
      <section style={{ background: "var(--surface-2)", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)", padding: "80px 0" }}>
        <div style={{ maxWidth: 1160, margin: "0 auto", padding: "0 24px" }}>
          <div style={{ marginBottom: 48 }}>
            <div className="chip" style={{ marginBottom: 14 }}>Your Report</div>
            <h2 style={{ fontFamily: "var(--font-head)", fontSize: 32, fontWeight: 800, letterSpacing: "-0.025em", marginBottom: 12 }}>Five Panels of Identity</h2>
            <p style={{ fontSize: 15, color: "var(--text-3)", maxWidth: 520 }}>
              Your result is not a score — it is a document. Each panel interprets a distinct dimension of spiritual formation.
            </p>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
            {PANELS.map((p) => (
              <div key={p.roman}
                style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "var(--r)", padding: "22px 24px", display: "grid", gridTemplateColumns: "48px 1fr 1fr", gap: 24, alignItems: "center" }}
              >
                <div style={{ width: 40, height: 40, borderRadius: "50%", background: "var(--teal-light)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <span style={{ fontFamily: "var(--font-head)", fontWeight: 800, fontSize: 13, color: "var(--teal)" }}>{p.roman}</span>
                </div>
                <div>
                  <div style={{ fontFamily: "var(--font-head)", fontWeight: 700, fontSize: 15, marginBottom: 2 }}>{p.name}</div>
                  <div style={{ fontSize: 11, color: "var(--teal)", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em" }}>{p.sub}</div>
                </div>
                <div style={{ fontSize: 13, color: "var(--text-3)", lineHeight: 1.55 }}>{p.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── PROFILES GRID ─── */}
      <section id="profiles" style={{ maxWidth: 1160, margin: "0 auto", padding: "80px 24px" }}>
        <div style={{ marginBottom: 48 }}>
          <div className="chip" style={{ marginBottom: 14 }}>All 14 Subprofiles</div>
          <h2 style={{ fontFamily: "var(--font-head)", fontSize: 32, fontWeight: 800, letterSpacing: "-0.025em", marginBottom: 12 }}>
            Seven Archetypes · Two Expressions Each
          </h2>
          <p style={{ fontSize: 15, color: "var(--text-3)", maxWidth: 520 }}>
            Every archetype has an extrovert and an introvert variant — 14 distinct spiritual identity subprofiles in total.
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))", gap: 16 }}>
          {ARCHETYPES.map((arch) => (
            <div key={arch.code} style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "var(--r-lg)", overflow: "hidden" }}>
              {/* Archetype header */}
              <div style={{ padding: "14px 18px", borderBottom: "1px solid var(--border)", display: "flex", alignItems: "center", gap: 10, background: "var(--surface-2)" }}>
                <div style={{ width: 10, height: 10, borderRadius: "50%", background: arch.color, flexShrink: 0 }} />
                <span style={{ fontFamily: "var(--font-head)", fontWeight: 700, fontSize: 12, textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--text-2)" }}>{arch.code}</span>
                <span style={{ fontSize: 13, color: "var(--text-3)", fontWeight: 500 }}>{arch.name}</span>
              </div>
              {/* Two profiles */}
              {arch.profiles.map((p, i) => (
                <div key={p.sub} style={{ padding: "14px 18px", borderBottom: i === 0 ? "1px solid var(--border)" : "none", display: "flex", gap: 14, alignItems: "flex-start" }}>
                  {/* Portrait */}
                  <div style={{ width: 52, height: 52, borderRadius: "50%", overflow: "hidden", flexShrink: 0, border: "2px solid var(--border)", background: arch.color }}>
                    <img src={p.img} alt={p.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 4 }}>
                      <div>
                        <div style={{ fontFamily: "var(--font-head)", fontWeight: 700, fontSize: 14 }}>{p.name}</div>
                        <div style={{ fontSize: 11, color: "var(--text-3)", marginTop: 1 }}>{p.orientation}</div>
                      </div>
                      <span style={{ fontSize: 9, fontFamily: "monospace", fontWeight: 700, color: "var(--text-4)", padding: "2px 6px", border: "1px solid var(--border)", borderRadius: 4, flexShrink: 0 }}>{p.sub}</span>
                    </div>
                    <p style={{ fontSize: 12, color: "var(--text-3)", lineHeight: 1.55, margin: 0 }}>{p.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* ─── STATEMENT ─── */}
      <section style={{ background: "var(--dark)", borderTop: "1px solid var(--dark-border)", borderBottom: "1px solid var(--dark-border)" }}>
        <div style={{ maxWidth: 800, margin: "0 auto", padding: "72px 24px", textAlign: "center" }}>
          <div style={{ width: 1, height: 40, background: "var(--teal)", margin: "0 auto 32px" }} />
          <p style={{ fontFamily: "var(--font-head)", fontSize: "clamp(17px,2.5vw,22px)", fontWeight: 500, color: "var(--dark-text-2)", lineHeight: 1.6, margin: "0 0 32px" }}>
            "The distinction between the soul and spirit manifests through five measured traits. This distinction reveals that the soul's expressive capacities are directly influenced by the spirit's core functions."
          </p>
          <span style={{ fontSize: 11, color: "var(--dark-text-2)", textTransform: "uppercase", letterSpacing: "0.14em", fontWeight: 600, opacity: .5 }}>RASIT-1 Foundation Hypothesis</span>
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section style={{ maxWidth: 1160, margin: "0 auto", padding: "80px 24px" }}>
        <div style={{ background: "var(--teal)", borderRadius: "var(--r-xl)", padding: "56px 48px", display: "grid", gridTemplateColumns: "1fr auto", gap: 48, alignItems: "center" }}>
          <div>
            <h2 style={{ fontFamily: "var(--font-head)", fontSize: 28, fontWeight: 800, color: "#fff", letterSpacing: "-0.025em", marginBottom: 10 }}>Ready to discover your spiritual identity?</h2>
            <p style={{ fontSize: 14, color: "rgba(255,255,255,.75)", lineHeight: 1.6 }}>
              20 questions. Five scored spiritual traits. A complete formation report in under 10 minutes.
            </p>
          </div>
          <button
            onClick={() => navigate("/assessment")}
            style={{ height: 52, padding: "0 32px", background: "#fff", color: "var(--teal-dark)", border: "none", borderRadius: "var(--r)", fontSize: 15, fontWeight: 700, cursor: "pointer", fontFamily: "var(--font-head)", whiteSpace: "nowrap" }}
          >
            Start Free Assessment
          </button>
        </div>
      </section>

      {/* ─── FOOTER ─── */}
      <footer style={{ background: "var(--dark-2)", borderTop: "1px solid var(--dark-border)" }}>
        <div style={{ maxWidth: 1160, margin: "0 auto", padding: "28px 24px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{ width: 24, height: 24, borderRadius: "50%", background: "var(--teal)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <span style={{ color: "#fff", fontSize: 9, fontWeight: 700 }}>R1</span>
            </div>
            <span style={{ fontSize: 12, color: "var(--dark-text-2)" }}>RASIT-1 · Robert Allen Spiritual Identity Tool</span>
          </div>
          <span style={{ fontSize: 12, color: "var(--dark-text-2)", opacity: .45 }}>© {new Date().getFullYear()} All rights reserved</span>
        </div>
      </footer>
    </div>
  );
}
