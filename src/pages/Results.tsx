import { useEffect, useState, useRef } from "react";
import { useParams, useLocation } from "wouter";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { type NormalizedAssessmentResult, type TraitScores, adaptApiResult } from "../lib/normalized";

const TRAITS: { key: keyof TraitScores; label: string; spiritual: string; scripture: string }[] = [
  { key: "conscientiousness",  label: "Conscientiousness",   spiritual: "Spiritual Mind",  scripture: "Romans 12:2"  },
  { key: "hope",               label: "Hope",                spiritual: "Visionary Will",  scripture: "Hebrews 11:1" },
  { key: "selfDiscipline",     label: "Self-Discipline",     spiritual: "Governed Will",   scripture: "1 Cor 9:27"   },
  { key: "emotionalStability", label: "Emotional Stability", spiritual: "Stilled Heart",   scripture: "Psalm 46:10"  },
  { key: "socialCompetence",   label: "Social Competence",   spiritual: "Relational Self", scripture: "1 Cor 12:12"  },
];

const PANELS = [
  { key: "seal", roman: "I", name: "The Seal", sub: "Identity" },
  { key: "tensions", roman: "II", name: "The Tensions", sub: "Sanctification" },
  { key: "soulMap", roman: "III", name: "The Soul Map", sub: "Cartography" },
  { key: "formationWord", roman: "IV", name: "The Formation Word", sub: "Prophecy" },
  { key: "rhythm", roman: "V", name: "The Rhythm", sub: "Liturgy" },
] as const;

const ARCHETYPE_COLORS: Record<string, string> = {
  "fv-e": "#1C3A70", "fv-i": "#1C3A70",
  "wl-e": "#1B4332", "wl-i": "#1B4332",
  "pe-e": "#7D3C00", "pe-i": "#7D3C00",
  "ct-e": "#7B241C", "ct-i": "#7B241C",
  "db-e": "#4A235A", "db-i": "#4A235A",
  "sk-e": "#1A3E5C", "sk-i": "#1A3E5C",
  "in-e": "#512E5F", "in-i": "#512E5F",
};

const RESULT_QUERY_KEY = (token: string) => ["assessment-result", token] as const;

function isNormalizedAssessmentResult(value: unknown): value is NormalizedAssessmentResult {
  return !!value && typeof value === "object" && "profileCode" in value && "panels" in value;
}

async function fetchResult(token: string) {
  const res = await fetch(`/api/assessment/result/${token}`);
  if (!res.ok) throw new Error("Profile not found.");
  return adaptApiResult(await res.json());
}

function useResultQuery(token?: string) {
  const queryClient = useQueryClient();
  return useQuery({
    queryKey: token ? RESULT_QUERY_KEY(token) : ["assessment-result", "missing"],
    enabled: !!token,
    queryFn: async () => {
      const raw = await fetchResult(token as string);
      queryClient.setQueryData(RESULT_QUERY_KEY(token as string), raw);
      return raw;
    },
    initialData: () => {
      if (!token) return undefined;
      const cached = queryClient.getQueryData(RESULT_QUERY_KEY(token));
      return isNormalizedAssessmentResult(cached) ? cached : undefined;
    },
  });
}

function AnimatedBar({ score }: { score: number }) {
  const [w, setW] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const pct = Math.min(100, ((score - 1) / 4) * 100);

  useEffect(() => {
    const ob = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setTimeout(() => setW(pct), 80); } }, { threshold: 0.4 });
    if (ref.current) ob.observe(ref.current);
    return () => ob.disconnect();
  }, [pct]);

  return (
    <div ref={ref} style={{ height: 6, background: "var(--border)", borderRadius: 100, overflow: "hidden", flex: 1 }}>
      <div style={{ height: "100%", background: "var(--teal)", borderRadius: 100, width: `${w}%`, transition: "width 1.1s cubic-bezier(.22,1,.36,1)" }} />
    </div>
  );
}

function renderContent(raw: string) {
  const lines = raw.split(/\n+/);
  return lines.map((line, i) => {
    if (!line.trim()) return null;
    if (line.startsWith("**") && line.endsWith("**")) {
      return (
        <div key={i} style={{ fontFamily: "var(--font-head)", fontWeight: 700, fontSize: 14, color: "var(--text)", marginTop: 20, marginBottom: 6 }}>
          {line.replace(/\*\*/g, "")}
        </div>
      );
    }
    if (line.startsWith("*") && line.endsWith("*")) {
      return (
        <div key={i} style={{ borderLeft: "2px solid var(--teal)", paddingLeft: 14, margin: "16px 0", fontStyle: "italic", color: "var(--text-2)", fontSize: 14, lineHeight: 1.65 }}>
          {line.replace(/^\*|\*$/g, "")}
        </div>
      );
    }
    const parts = line.split(/\*\*(.*?)\*\*/g);
    return (
      <p key={i} style={{ fontSize: 14, color: "var(--text-3)", lineHeight: 1.7, margin: "0 0 10px" }}>
        {parts.map((p, j) => j % 2 === 1 ? <strong key={j} style={{ color: "var(--text-2)", fontWeight: 600 }}>{p}</strong> : p)}
      </p>
    );
  });
}

export function ResultsSummary() {
  const { token } = useParams<{ token: string }>();
  const [, navigate] = useLocation();
  const query = useResultQuery(token);
  const [panel, setPanel] = useState("seal");
  const [pdfLoading, setPdfLoading] = useState(false);
  const result = query.data;
  const loading = query.isLoading;
  const error = query.isError ? "Profile not found." : null;

  const downloadPdf = async () => {
    if (!token || pdfLoading) return;
    setPdfLoading(true);
    try {
      const res = await fetch(`/api/assessment/pdf/${token}`);
      if (!res.ok) throw new Error();
      const html = await res.text();
      const win = window.open("", "_blank");
      if (win) { win.document.write(html); win.document.close(); setTimeout(() => win.print(), 700); }
    } catch { alert("PDF generation failed. Please try again."); }
    finally { setPdfLoading(false); }
  };

  if (loading) return (
    <div style={{ minHeight: "100vh", background: "var(--bg)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--font-body)" }}>
      <div style={{ textAlign: "center" }}>
        <div style={{ width: 36, height: 36, border: "3px solid var(--border)", borderTopColor: "var(--teal)", borderRadius: "50%", animation: "spin .7s linear infinite", margin: "0 auto 16px" }} />
        <p style={{ fontSize: 14, color: "var(--text-3)" }}>Preparing your profile…</p>
      </div>
    </div>
  );

  if (error || !result) return (
    <div style={{ minHeight: "100vh", background: "var(--bg)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--font-body)" }}>
      <div style={{ textAlign: "center", maxWidth: 360 }}>
        <p style={{ fontFamily: "var(--font-head)", fontSize: 20, fontWeight: 700, marginBottom: 8 }}>Profile Not Found</p>
        <p style={{ fontSize: 14, color: "var(--text-3)", marginBottom: 24 }}>{error}</p>
        <button onClick={() => navigate("/")} style={{ height: 40, padding: "0 20px", background: "var(--teal)", color: "#fff", border: "none", borderRadius: "var(--r)", fontSize: 14, fontWeight: 600, cursor: "pointer" }}>Return Home</button>
      </div>
    </div>
  );

  const code = result.profileCode.toUpperCase();
  const sealColor = ARCHETYPE_COLORS[result.profileCode] ?? "#1e2535";
  const activePanel = result.panels[panel as keyof typeof result.panels];

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg)", fontFamily: "var(--font-body)" }}>
      <header style={{ position: "sticky", top: 0, zIndex: 50, background: "var(--surface)", borderBottom: "1px solid var(--border)" }}>
        <div style={{ maxWidth: 1020, margin: "0 auto", padding: "0 24px", height: 56, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <button onClick={() => navigate("/")} style={{ display: "flex", alignItems: "center", gap: 6, color: "var(--text-3)", background: "none", border: "none", cursor: "pointer", fontSize: 13, fontFamily: "var(--font-body)" }}>
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M9 11L5 7l4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
            Home
          </button>
          <span style={{ fontFamily: "var(--font-head)", fontWeight: 700, fontSize: 13, color: "var(--text-3)", letterSpacing: "0.05em" }}>RASIT-1 REPORT</span>
          <button onClick={downloadPdf} disabled={pdfLoading} style={{ height: 34, padding: "0 16px", background: "var(--teal)", color: "#fff", border: "none", borderRadius: "var(--r)", fontSize: 12, fontWeight: 700, cursor: "pointer", fontFamily: "var(--font-head)", display: "flex", alignItems: "center", gap: 7, opacity: pdfLoading ? .6 : 1 }}>
            {pdfLoading ? <div style={{ width: 12, height: 12, border: "2px solid rgba(255,255,255,.3)", borderTopColor: "#fff", borderRadius: "50%", animation: "spin .7s linear infinite" }} /> : <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M6 1v7M3 6l3 3 3-3M1 11h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>}
            Save PDF
          </button>
        </div>
      </header>
      <section style={{ background: sealColor, minHeight: "60vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "64px 24px", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, opacity: .04, backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 47px, rgba(255,255,255,.5) 48px), repeating-linear-gradient(90deg, transparent, transparent 47px, rgba(255,255,255,.5) 48px)" }} />
        <div style={{ position: "relative", zIndex: 1, textAlign: "center", maxWidth: 640 }} className="anim-fade-up">
          <div style={{ width: 88, height: 88, borderRadius: "50%", overflow: "hidden", margin: "0 auto 24px", border: "3px solid rgba(255,255,255,.2)", background: sealColor }}>
            <img src={`/profiles/${result.profileCode}.png`} alt={result.subprofile} style={{ width: "100%", height: "100%", objectFit: "cover" }} onError={e => { (e.target as HTMLImageElement).style.display = "none"; }} />
          </div>
          <div style={{ display: "flex", gap: 8, justifyContent: "center", marginBottom: 16 }}>
            <div className="chip chip-dark">{code}</div>
            <div className="chip chip-dark">{result.isExtrovert ? "Extrovert" : "Introvert"}</div>
          </div>
          <p style={{ fontFamily: "var(--font-head)", fontWeight: 600, fontSize: 12, color: "rgba(255,255,255,.55)", letterSpacing: "0.14em", textTransform: "uppercase", marginBottom: 12 }}>{result.archetype}</p>
          <h1 style={{ fontFamily: "var(--font-head)", fontWeight: 800, fontSize: "clamp(36px,6vw,60px)", color: "#fff", letterSpacing: "-0.03em", lineHeight: 1.05, marginBottom: 28 }}>{result.subprofile}</h1>
          {result.panels.seal.scriptureReference && (
            <div style={{ marginTop: 8, marginBottom: 8 }}>
              <div style={{ display: "inline-block", background: "rgba(255,255,255,.08)", border: "1px solid rgba(255,255,255,.12)", borderRadius: "var(--r)", padding: "20px 28px", maxWidth: 520, textAlign: "center" }}>
                <p style={{ fontSize: 11, fontWeight: 600, color: "rgba(255,255,255,.45)", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 10 }}>{result.panels.seal.scriptureReference}</p>
                <p style={{ fontFamily: "var(--font-head)", fontStyle: "italic", fontWeight: 400, fontSize: 17, color: "rgba(255,255,255,.78)", lineHeight: 1.6, margin: 0 }}>"{result.panels.seal.scriptureText}"</p>
              </div>
            </div>
          )}
          <div style={{ display: "flex", gap: 8, justifyContent: "center", flexWrap: "wrap", marginTop: 24 }}>
            {[result.discAlignment, result.cognitiveStack, result.designation].filter(Boolean).map((tag, i) => (
              <span key={i} style={{ fontSize: 11, color: "rgba(255,255,255,.45)", background: "rgba(255,255,255,.06)", border: "1px solid rgba(255,255,255,.1)", borderRadius: "var(--r-sm)", padding: "4px 10px", letterSpacing: "0.04em" }}>{tag}</span>
            ))}
          </div>
        </div>
      </section>
      {(result.name) && (
        <div style={{ background: "var(--surface)", borderBottom: "1px solid var(--border)", padding: "12px 24px" }}>
          <div style={{ maxWidth: 1020, margin: "0 auto", display: "flex", alignItems: "center", gap: 12 }}>
            <span style={{ fontSize: 13, color: "var(--text-3)" }}>Report for</span>
            <span style={{ fontFamily: "var(--font-head)", fontWeight: 700, fontSize: 13, color: "var(--text)" }}>{result.name}</span>
            <span style={{ width: 1, height: 14, background: "var(--border)" }} />
            <span style={{ fontSize: 12, color: "var(--text-4)" }}>{new Date(result.createdAt).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}</span>
          </div>
        </div>
      )}
      <section style={{ maxWidth: 1020, margin: "0 auto", padding: "56px 24px 0" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 24 }}>
          <div>
            <div className="chip" style={{ marginBottom: 10 }}>Soul Map</div>
            <h2 style={{ fontFamily: "var(--font-head)", fontWeight: 800, fontSize: 22, letterSpacing: "-0.02em" }}>Five Spiritual Traits</h2>
            <p style={{ fontSize: 13, color: "var(--text-3)", marginTop: 4 }}>Your scored spiritual faculties — anchored to scripture, measured through assessment.</p>
          </div>
        </div>
        <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "var(--r-lg)", overflow: "hidden" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 120px 1fr 48px", gap: 16, padding: "10px 20px", background: "var(--surface-2)", borderBottom: "1px solid var(--border)" }}>
            <span style={{ fontSize: 10, fontWeight: 700, color: "var(--text-4)", textTransform: "uppercase", letterSpacing: "0.1em" }}>Trait (Spiritual Expression)</span>
            <span style={{ fontSize: 10, fontWeight: 700, color: "var(--text-4)", textTransform: "uppercase", letterSpacing: "0.1em" }}>Scripture</span>
            <span style={{ fontSize: 10, fontWeight: 700, color: "var(--text-4)", textTransform: "uppercase", letterSpacing: "0.1em" }}>Measurement</span>
            <span style={{ fontSize: 10, fontWeight: 700, color: "var(--text-4)", textTransform: "uppercase", letterSpacing: "0.1em", textAlign: "right" }}>Score</span>
          </div>
          {TRAITS.map((t, i) => {
            const score = result.traitScores[t.key] ?? 0;
            return (
              <div key={t.key} style={{ display: "grid", gridTemplateColumns: "1fr 120px 1fr 48px", gap: 16, padding: "16px 20px", borderBottom: i < TRAITS.length - 1 ? "1px solid var(--border)" : "none", alignItems: "center" }}>
                <div>
                  <div style={{ fontFamily: "var(--font-head)", fontWeight: 700, fontSize: 14, marginBottom: 2 }}>{t.label}</div>
                  <div style={{ fontSize: 11, color: "var(--teal)", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.07em" }}>{t.spiritual}</div>
                </div>
                <div style={{ fontSize: 11, color: "var(--text-4)", fontWeight: 500 }}>{t.scripture}</div>
                <AnimatedBar score={score} />
                <div style={{ fontFamily: "var(--font-head)", fontWeight: 800, fontSize: 18, color: "var(--text)", textAlign: "right", letterSpacing: "-0.02em" }}>{score.toFixed(1)}</div>
              </div>
            );
          })}
        </div>
      </section>
      <section style={{ maxWidth: 1020, margin: "0 auto", padding: "56px 24px 80px" }}>
        <div style={{ marginBottom: 28 }}>
          <div className="chip" style={{ marginBottom: 10 }}>Formation Report</div>
          <h2 style={{ fontFamily: "var(--font-head)", fontWeight: 800, fontSize: 22, letterSpacing: "-0.02em" }}>Five Panels of Interpretation</h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "220px 1fr", gap: 20, alignItems: "start" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 2, position: "sticky", top: 76 }}>
            {PANELS.map((p) => {
              const isActive = panel === p.key;
              return (
                <button key={p.key} onClick={() => setPanel(p.key)} style={{ display: "flex", alignItems: "center", gap: 12, padding: "11px 14px", background: isActive ? "var(--teal-light)" : "transparent", border: isActive ? "1px solid rgba(45,125,123,.2)" : "1px solid transparent", borderRadius: "var(--r)", cursor: "pointer", textAlign: "left", transition: "all .15s" }}>
                  <div style={{ width: 28, height: 28, borderRadius: "50%", background: isActive ? "var(--teal)" : "var(--surface-2)", border: `1px solid ${isActive ? "var(--teal)" : "var(--border)"}`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <span style={{ fontFamily: "var(--font-head)", fontWeight: 800, fontSize: 11, color: isActive ? "#fff" : "var(--text-3)" }}>{p.roman}</span>
                  </div>
                  <div>
                    <div style={{ fontFamily: "var(--font-head)", fontWeight: 700, fontSize: 12, color: isActive ? "var(--teal-dark)" : "var(--text-2)" }}>{p.name}</div>
                    <div style={{ fontSize: 10, color: isActive ? "var(--teal)" : "var(--text-4)", fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.06em" }}>{p.sub}</div>
                  </div>
                </button>
              );
            })}
          </div>
          <div key={panel} style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "var(--r-lg)", overflow: "hidden" }} className="anim-fade-in">
            <div style={{ padding: "20px 24px", borderBottom: "1px solid var(--border)", background: "var(--surface-2)" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{ width: 36, height: 36, borderRadius: "50%", background: "var(--teal)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <span style={{ fontFamily: "var(--font-head)", fontWeight: 800, fontSize: 13, color: "#fff" }}>{PANELS.find(p => p.key === panel)?.roman}</span>
                </div>
                <div>
                  <div style={{ fontFamily: "var(--font-head)", fontWeight: 800, fontSize: 17 }}>{activePanel?.title}</div>
                  <div style={{ fontSize: 11, color: "var(--teal)", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em" }}>Panel {PANELS.find(p => p.key === panel)?.roman} · {PANELS.find(p => p.key === panel)?.sub}</div>
                </div>
              </div>
            </div>
            {activePanel?.scriptureReference && (
              <div style={{ margin: "20px 24px 4px", padding: "14px 18px", background: "var(--teal-light)", border: "1px solid rgba(45,125,123,.15)", borderLeft: "3px solid var(--teal)", borderRadius: "0 var(--r) var(--r) 0" }}>
                <p style={{ fontSize: 11, fontWeight: 700, color: "var(--teal)", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 6 }}>{activePanel.scriptureReference}</p>
                <p style={{ fontFamily: "var(--font-head)", fontStyle: "italic", fontWeight: 500, fontSize: 14, color: "var(--text-2)", lineHeight: 1.6, margin: 0 }}>"{activePanel.scriptureText}"</p>
              </div>
            )}
            <div style={{ padding: "16px 24px 24px" }}>{renderContent(activePanel?.content ?? "")}</div>
          </div>
        </div>
      </section>
      <section style={{ background: "var(--dark)", borderTop: "1px solid var(--dark-border)" }}>
        <div style={{ maxWidth: 1020, margin: "0 auto", padding: "56px 24px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr auto", gap: 40, alignItems: "center" }}>
            <div>
              <div className="chip chip-dark" style={{ marginBottom: 14 }}>Download</div>
              <h2 style={{ fontFamily: "var(--font-head)", fontWeight: 800, fontSize: 24, color: "var(--dark-text)", letterSpacing: "-0.02em", marginBottom: 10 }}>Save Your Full Report as PDF</h2>
              <p style={{ fontSize: 14, color: "var(--dark-text-2)", lineHeight: 1.6, maxWidth: 480 }}>A formatted export of your complete RASIT-1 report — all five panels, your soul trait chart, and your formation word.</p>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <button onClick={downloadPdf} disabled={pdfLoading} style={{ height: 48, padding: "0 28px", background: "var(--teal)", color: "#fff", border: "none", borderRadius: "var(--r)", fontSize: 14, fontWeight: 700, cursor: "pointer", fontFamily: "var(--font-head)", display: "flex", alignItems: "center", gap: 8, whiteSpace: "nowrap", opacity: pdfLoading ? .6 : 1 }}>
                {pdfLoading ? <div style={{ width: 14, height: 14, border: "2px solid rgba(255,255,255,.3)", borderTopColor: "#fff", borderRadius: "50%", animation: "spin .7s linear infinite" }} /> : <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M7 1v8M4 7l3 3 3-3M1 13h12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>}
                Download PDF
              </button>
              <button onClick={() => navigate("/assessment")} style={{ height: 40, padding: "0 20px", background: "transparent", color: "var(--dark-text-2)", border: "1px solid var(--dark-border)", borderRadius: "var(--r)", fontSize: 13, fontWeight: 500, cursor: "pointer", fontFamily: "var(--font-body)" }}>Retake Assessment</button>
            </div>
          </div>
        </div>
      </section>
      <footer style={{ background: "var(--dark-3)", borderTop: "1px solid var(--dark-border)" }}>
        <div style={{ maxWidth: 1020, margin: "0 auto", padding: "20px 24px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontSize: 11, color: "var(--dark-text-2)", opacity: .4 }}>RASIT-1 © {new Date().getFullYear()} Robert Allen Spiritual Identity Tool</span>
          <span style={{ fontSize: 11, color: "var(--dark-text-2)", opacity: .4 }}>Profile: {code} · {token?.slice(0, 8)}…</span>
        </div>
      </footer>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } } .anim-fade-in { animation: fadein .3s ease both; } @keyframes fadein { from { opacity:0; } to { opacity:1; } }`}</style>
    </div>
  );
}

function ViewShell({ title, children, backHref = "/results" }: { title: string; children: React.ReactNode; backHref?: string }) {
  return (
    <div style={{ minHeight: "100vh", background: "var(--bg)", fontFamily: "var(--font-body)" }}>
      <header style={{ position: "sticky", top: 0, zIndex: 50, background: "var(--surface)", borderBottom: "1px solid var(--border)" }}>
        <div style={{ maxWidth: 1020, margin: "0 auto", padding: "0 24px", height: 56, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <span style={{ fontFamily: "var(--font-head)", fontWeight: 700, fontSize: 13, color: "var(--text-3)", letterSpacing: "0.05em" }}>{title}</span>
          <a href={backHref} style={{ fontSize: 13, color: "var(--text-3)" }}>Back</a>
        </div>
      </header>
      {children}
    </div>
  );
}

export function IdentitySubroute() {
  const { token } = useParams<{ token: string }>();
  const { data } = useResultQuery(token);
  if (!data) return null;
  return <ViewShell title="Identity">{renderContent(data.identityData.identityStatement)}</ViewShell>;
}

export function TensionsSubroute() {
  const { token } = useParams<{ token: string }>();
  const { data } = useResultQuery(token);
  if (!data) return null;
  return <ViewShell title="Tensions">{renderContent(`${data.tensionsData.shadowNarrative}\n\n${data.tensionsData.inferiorFunctionNarrative}\n\n${data.tensionsData.weakestDiscNarrative}`)}</ViewShell>;
}

export function SoulSubroute() {
  const { token } = useParams<{ token: string }>();
  const { data } = useResultQuery(token);
  if (!data) return null;
  const faculties = data.soulFaculties;
  const content = faculties.length
    ? faculties.map(f => `**${f.faculty} (${f.greekName}) — ${f.trait}**\nScore Range: ${f.scoreRange}\n${f.expression}`).join("\n\n")
    : data.panels.soulMap.content;
  return <ViewShell title="Soul">{renderContent(content)}</ViewShell>;
}

export function FormationSubroute() {
  const { token } = useParams<{ token: string }>();
  const { data } = useResultQuery(token);
  if (!data) return null;
  const vm = data.formationData;
  return <ViewShell title="Formation">{renderContent(`${vm.interactionTerm}\n\n${vm.interactionTermDesc}\n\n${vm.formationDeltaIndicator}\n\n*${vm.formationWord}*`)}</ViewShell>;
}

export function RhythmSubroute() {
  const { token } = useParams<{ token: string }>();
  const { data } = useResultQuery(token);
  if (!data) return null;
  const vm = data.rhythmData;
  return <ViewShell title="Rhythm">{renderContent(`**Recharge:** ${vm.rechargePct}/${vm.deployPct}\n\n${vm.rechargeMode}\n\n${vm.deployMode}\n\n${vm.cycleWarning}`)}</ViewShell>;
}

export default ResultsSummary;
