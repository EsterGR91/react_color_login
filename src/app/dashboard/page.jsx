"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

export default function Dashboard() {
  const [ok, setOk] = useState(false);
  useEffect(() => setOk(localStorage.getItem("isLoggedIn") === "1"), []);
  if (!ok) {
    return (
      <main style={{ padding: 24 }}>
        <h2>Acceso restringido</h2>
        <p>Debes iniciar sesión.</p>
        <Link href="/login">Ir al login</Link>
      </main>
    );
  }
  return (
    <main style={{ padding: 24 }}>
      <h1>¡Hola, Ester! </h1>
      <p>Bienvenida a tu dashboard.</p>
      <ul style={{ marginTop: 16 }}>
        <li>✔️ Login con validación</li>
        <li>✔️ Redirección a segunda pantalla</li>
      
      
        
      </ul>
      <button
        style={{ marginTop: 20, padding: "10px 14px", borderRadius: 10, border: "1px solid #94a3b8" }}
        onClick={() => { localStorage.removeItem("isLoggedIn"); window.location.href = "/login"; }}
      >
        Cerrar sesión
      </button>
    </main>
  );
}
