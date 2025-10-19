export default function Header() {
  return (
    <header
      style={{
        padding: "12px 20px",
        borderBottom: "1px solid rgba(148,163,184,.25)",
        display: "flex",
        alignItems: "center",
        gap: 12,
      }}
    >
      <div
        style={{
          width: 28,
          height: 28,
          borderRadius: 999,
          background:
            "linear-gradient(135deg, #7cffe3, #64d5ff 40%, #a38bff)",
        }}
      />
      <strong>React + Next.js — Demo Login</strong>
    </header>
  );
}
