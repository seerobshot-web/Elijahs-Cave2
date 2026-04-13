export default function NotFound() {
  return (
    <div style={{ minHeight: "100vh", width: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "var(--bg)", padding: "16px" }}>
      <div style={{ width: "100%", maxWidth: "540px", border: "1px solid var(--border)", borderRadius: "var(--r-lg)", background: "var(--surface)", padding: "28px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "12px" }}>
          <div style={{ width: "24px", height: "24px", borderRadius: "999px", background: "var(--error)" }} />
          <h1 style={{ fontSize: "28px", lineHeight: 1.1, fontWeight: 700, color: "var(--text)", margin: 0 }}>404 Page Not Found</h1>
        </div>
        <p style={{ margin: 0, fontSize: "14px", color: "var(--text-3)" }}>
          The route exists in the app router only when it is mapped in <code>src/App.tsx</code>.
        </p>
      </div>
    </div>
  );
}
