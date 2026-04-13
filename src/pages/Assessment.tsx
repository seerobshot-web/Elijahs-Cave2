import { useState, useCallback } from "react";
import { useLocation } from "wouter";

const QUESTIONS = [
  "I approach my spiritual practices with careful planning and follow-through, rarely missing commitments I've made to growth.",
  "I set clear goals for my spiritual development and track my progress systematically.",
  "I believe that God is actively working toward a better future, and this conviction energizes my daily life.",
  "When facing challenges, I naturally look for the redemptive possibility within the difficulty.",
  "I maintain consistent spiritual practices even when I don't feel motivated or spiritually 'alive.'",
  "I can delay immediate gratification in order to pursue long-term spiritual goals.",
  "I remain grounded and composed during seasons of spiritual dryness or personal turbulence.",
  "My emotional state doesn't dramatically shift based on external circumstances or others' opinions of me.",
  "I find deep meaning in spiritual community and actively contribute to the growth of others around me.",
  "I naturally build bridges between people with different spiritual perspectives or backgrounds.",
  "When making important decisions, I trust my intuition and vision of the future more than analysis of the past.",
  "I am energized by imagining what could be rather than improving what already is.",
  "I prefer making decisions quickly, even with incomplete information, rather than waiting for certainty.",
  "I generate creative solutions to problems that others haven't considered.",
  "I find it easy to see multiple perspectives simultaneously when navigating complex situations.",
  "I prefer taking decisive action to extended deliberation — movement clarifies more than analysis.",
  "I am most energized when working with and through people to accomplish significant goals.",
  "I naturally seek out new experiences, teachings, and frameworks to deepen my spiritual understanding.",
  "I feel a strong sense of responsibility to initiate change rather than wait for others to lead.",
  "I recharge most effectively through solitude and internal reflection rather than social engagement.",
];

const LIKERT = [
  { value: 1, short: "Strongly\nDisagree", scale: 0.78 },
  { value: 2, short: "Disagree",           scale: 0.88 },
  { value: 3, short: "Neutral",            scale: 1.0  },
  { value: 4, short: "Agree",              scale: 1.12 },
  { value: 5, short: "Strongly\nAgree",    scale: 1.26 },
];

export default function Assessment() {
  const [, navigate] = useLocation();
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [direction, setDirection] = useState<"fwd" | "bwd">("fwd");
  const [animKey, setAnimKey] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hovered, setHovered] = useState<number | null>(null);

  const total = QUESTIONS.length;
  const progressPct = ((current + 1) / total) * 100;
  const isLast = current === total - 1;
  const answered = Object.keys(answers).length;

  const select = useCallback(async (value: number) => {
    const newAnswers = { ...answers, [current]: value };
    setAnswers(newAnswers);

    if (isLast) {
      setIsSubmitting(true);
      setError(null);
      try {
        const arr = Array.from({ length: total }, (_, i) => newAnswers[i] ?? 3);
        const res = await fetch("/api/assessment/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ answers: arr }),
        });
        if (!res.ok) throw new Error();
        const data = await res.json();
        navigate(`/results/${data.token}`);
      } catch {
        setError("Submission failed. Please try again.");
        setIsSubmitting(false);
      }
    } else {
      setDirection("fwd");
      setAnimKey(k => k + 1);
      setCurrent(c => c + 1);
    }
  }, [answers, current, isLast, total, navigate]);

  const goBack = useCallback(() => {
    if (current === 0) return;
    setDirection("bwd");
    setAnimKey(k => k + 1);
    setCurrent(c => c - 1);
  }, [current]);

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg)", display: "flex", flexDirection: "column", fontFamily: "var(--font-body)" }}>

      {/* ─── TOP BAR ─── */}
      <header style={{ background: "var(--surface)", borderBottom: "1px solid var(--border)", position: "sticky", top: 0, zIndex: 50 }}>
        <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 24px", height: 56, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <button onClick={() => navigate("/")}
            style={{ display: "flex", alignItems: "center", gap: 6, color: "var(--text-3)", background: "none", border: "none", cursor: "pointer", fontSize: 13, fontFamily: "var(--font-body)", padding: 0 }}
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M9 11L5 7l4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Exit
          </button>
          <span style={{ fontFamily: "var(--font-head)", fontWeight: 700, fontSize: 13, color: "var(--text-3)", letterSpacing: "0.05em" }}>RASIT-1</span>
          <span style={{ fontFamily: "var(--font-head)", fontWeight: 600, fontSize: 13, color: "var(--text-3)", fontVariantNumeric: "tabular-nums" }}>
            {current + 1} / {total}
          </span>
        </div>

        {/* Progress bar */}
        <div style={{ height: 3, background: "var(--border)" }}>
          <div style={{ height: "100%", background: "var(--teal)", width: `${progressPct}%`, transition: "width 0.45s cubic-bezier(.22,1,.36,1)" }} />
        </div>
      </header>

      {/* ─── QUESTION AREA ─── */}
      <main style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "40px 24px" }}>
        <div
          key={animKey}
          style={{
            width: "100%", maxWidth: 600,
            animation: `${direction === "fwd" ? "slide-right" : "slide-left"} .38s cubic-bezier(.22,1,.36,1) both`,
          }}
        >
          {/* Question badge */}
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 28 }}>
            <div style={{ height: 24, padding: "0 10px", background: "var(--teal-light)", border: "1px solid rgba(45,125,123,.18)", borderRadius: 100, display: "flex", alignItems: "center", gap: 6 }}>
              <div style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--teal)" }} />
              <span style={{ fontSize: 11, fontWeight: 700, color: "var(--teal-dark)", fontFamily: "var(--font-head)", textTransform: "uppercase", letterSpacing: "0.08em" }}>
                Question {current + 1}
              </span>
            </div>
            <span style={{ fontSize: 11, color: "var(--text-4)", fontWeight: 500 }}>{total - current - 1} remaining</span>
          </div>

          {/* Question text */}
          <h2 style={{ fontFamily: "var(--font-head)", fontSize: "clamp(18px,3vw,24px)", fontWeight: 700, color: "var(--text)", lineHeight: 1.4, letterSpacing: "-0.015em", marginBottom: 44 }}>
            {QUESTIONS[current]}
          </h2>

          {/* Likert buttons */}
          <div style={{ display: "flex", gap: 10, alignItems: "flex-end", justifyContent: "center" }}>
            {LIKERT.map(({ value, short, scale }) => {
              const isSelected = answers[current] === value;
              const isHov = hovered === value;
              const baseSize = 48;
              const size = baseSize * scale;

              return (
                <div key={value} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10, flex: "0 0 auto" }}>
                  <button
                    onClick={() => select(value)}
                    onMouseEnter={() => setHovered(value)}
                    onMouseLeave={() => setHovered(null)}
                    disabled={isSubmitting}
                    style={{
                      width: size, height: size,
                      borderRadius: "50%",
                      border: isSelected ? "2.5px solid var(--teal)" : isHov ? "2px solid var(--teal)" : "2px solid var(--border-2)",
                      background: isSelected ? "var(--teal)" : isHov ? "var(--teal-light)" : "var(--surface)",
                      cursor: isSubmitting ? "not-allowed" : "pointer",
                      transition: "all .15s ease",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    {isSelected && (
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                        <path d="M2.5 7l3 3 6-6" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    )}
                  </button>
                  <span style={{
                    fontSize: 10, fontWeight: 600, color: isSelected ? "var(--teal)" : "var(--text-4)",
                    textAlign: "center", whiteSpace: "pre-line", lineHeight: 1.3, maxWidth: 56,
                    fontFamily: "var(--font-head)", textTransform: "uppercase", letterSpacing: "0.05em",
                    transition: "color .15s",
                  }}>
                    {short}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Guidance */}
          <p style={{ textAlign: "center", fontSize: 12, color: "var(--text-4)", marginTop: 32 }}>
            Tap a circle to answer and advance — no submit needed
          </p>

          {/* Error */}
          {error && (
            <div style={{ marginTop: 24, padding: "12px 16px", background: "rgba(192,57,43,.07)", border: "1px solid rgba(192,57,43,.2)", borderRadius: "var(--r)", fontSize: 13, color: "var(--error)", textAlign: "center" }}>
              {error} — <button onClick={() => select(answers[current] ?? 3)} style={{ background: "none", border: "none", color: "var(--error)", cursor: "pointer", fontWeight: 600, textDecoration: "underline" }}>retry</button>
            </div>
          )}

          {/* Submitting */}
          {isSubmitting && (
            <div style={{ marginTop: 24, textAlign: "center", display: "flex", alignItems: "center", justifyContent: "center", gap: 10 }} className="anim-fade-in">
              <div style={{ width: 16, height: 16, border: "2.5px solid var(--teal-light)", borderTopColor: "var(--teal)", borderRadius: "50%", animation: "spin 0.7s linear infinite" }} />
              <span style={{ fontSize: 13, color: "var(--text-3)" }}>Computing your spiritual identity profile…</span>
            </div>
          )}
        </div>
      </main>

      {/* ─── BOTTOM NAV ─── */}
      <footer style={{ background: "var(--surface)", borderTop: "1px solid var(--border)", padding: "14px 24px" }}>
        <div style={{ maxWidth: 600, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <button
            onClick={goBack}
            disabled={current === 0 || isSubmitting}
            style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 13, color: "var(--text-3)", background: "none", border: "none", cursor: current === 0 ? "not-allowed" : "pointer", opacity: current === 0 ? .3 : 1, fontFamily: "var(--font-body)", padding: 0 }}
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M9 11L5 7l4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Previous
          </button>

          {/* Dot progress */}
          <div style={{ display: "flex", gap: 4, alignItems: "center" }}>
            {Array.from({ length: total }).map((_, i) => {
              const isActive = i === current;
              const isDone = i < current || answers[i] !== undefined;
              return (
                <div key={i} style={{
                  borderRadius: 100,
                  height: 5,
                  width: isActive ? 18 : 5,
                  background: isActive ? "var(--teal)" : isDone ? "var(--teal)" : "var(--border-2)",
                  opacity: isDone && !isActive ? .45 : 1,
                  transition: "all .2s ease",
                }} />
              );
            })}
          </div>

          <span style={{ fontSize: 12, color: "var(--text-4)", fontVariantNumeric: "tabular-nums", fontFamily: "var(--font-head)", fontWeight: 600 }}>
            {answered}/{total}
          </span>
        </div>
      </footer>

      <style>{`
        @keyframes slide-right { from { opacity: 0; transform: translateX(28px); } to { opacity: 1; transform: translateX(0); } }
        @keyframes slide-left  { from { opacity: 0; transform: translateX(-28px); } to { opacity: 1; transform: translateX(0); } }
        @keyframes spin         { to { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
}
