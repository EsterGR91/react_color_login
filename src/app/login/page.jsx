"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import styles from "./login.module.css";

/** Credenciales */
const DEMO_USER = { email: "admin@demo.com", password: "123456" };

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [show, setShow] = useState(false);
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);

  function validate() {
    if (!email || !pass) {
      setMsg("Por favor, complete ambos campos.");
      return false;
    }
    return true;
  }

  async function onSubmit(e) {
    e.preventDefault();
    setMsg("");

    if (!validate()) return;

    setLoading(true);

    // Validación  de datos (mock)
    if (email === DEMO_USER.email && pass === DEMO_USER.password) {
      // flag 
      localStorage.setItem("isLoggedIn", "1");
      setMsg("✅ Login exitoso. Redirigiendo…");
      // Redirige a la segunda pantalla (dashboard)
      setTimeout(() => router.push("/dashboard"), 700);
    } else {
      setMsg("❌ Credenciales inválidas.");
    }

    setLoading(false);
  }

  return (
    <div className={styles.wrapper}>
      <div className={styles.card}>
        <div className={styles.logoCircle}>Login</div>

        <h1 className={styles.title}>Bienvenida, Ester</h1>
        <p className={styles.subtitle}>Accede a tu cuenta para continuar</p>

        <form className={styles.form} onSubmit={onSubmit} noValidate>
          <label className={styles.label}>
            Correo
            <input
              className={styles.input}
              type="email"
              placeholder="tu@correo.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
            />
          </label>

          <label className={styles.label}>
            Contraseña
            <div className={styles.passRow}>
              <input
                className={styles.input}
                type={show ? "text" : "password"}
                placeholder="•••••••"
                value={pass}
                onChange={(e) => setPass(e.target.value)}
                autoComplete="current-password"
              />
              <button
                type="button"
                className={styles.ghostBtn}
                onClick={() => setShow(!show)}
                aria-label="Mostrar u ocultar contraseña"
                title={show ? "Ocultar contraseña" : "Mostrar contraseña"}
              >
                {show ? "🙈" : "👁️"}
              </button>
            </div>
          </label>

          <button className={styles.primaryBtn} type="submit" disabled={loading}>
            {loading ? "Ingresando..." : "Ingresar"}
          </button>

          {msg && <p className={styles.message}>{msg}</p>}
        </form>
      </div>
    </div>
  );
}
