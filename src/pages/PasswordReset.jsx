import { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  confirmPasswordReset,
  requestPasswordReset,
} from "../api/passwordReset.js";
import { resetTokenFromSearch } from "../passwordResetToken.js";

export default function PasswordReset() {
  const [searchParams] = useSearchParams();
  const token = useMemo(() => resetTokenFromSearch(searchParams), [searchParams]);

  return (
    <main id="contenido" className="auth-page">
      <section className="wrap auth-wrap">
        <p className="kicker">Cuenta</p>
        {token ? <ConfirmForm token={token} /> : <RequestForm />}
      </section>
    </main>
  );
}

function RequestForm() {
  const [email, setEmail] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState("");

  async function onSubmit(event) {
    event.preventDefault();
    const value = email.trim();
    if (!value) {
      setError("Escribe el correo de tu cuenta.");
      setDone("");
      return;
    }
    setPending(true);
    setError("");
    setDone("");
    try {
      const message = await requestPasswordReset(value);
      setDone(message);
    } catch (err) {
      setError(err.message);
    } finally {
      setPending(false);
    }
  }

  return (
    <>
      <h1 className="display">Restablece tu contraseña</h1>
      <p className="lead">
        Escribe el correo de tu cuenta. Si hay una cuenta con ese correo,
        recibirás un enlace para elegir una contraseña nueva.
      </p>
      {done ? (
        <p className="auth-status auth-status-ok" role="status">
          {done}
        </p>
      ) : (
        <form className="auth-card" onSubmit={onSubmit} noValidate>
          <div className="auth-field">
            <label htmlFor="reset-email">Correo</label>
            <input
              id="reset-email"
              name="email"
              type="email"
              autoComplete="email"
              inputMode="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              disabled={pending}
              required
            />
          </div>
          {error ? (
            <p className="auth-status auth-status-error" role="alert">
              {error}
            </p>
          ) : null}
          <button className="btn btn-primary" type="submit" disabled={pending}>
            {pending ? "Enviando…" : "Enviar enlace"}
          </button>
        </form>
      )}
    </>
  );
}

function ConfirmForm({ token }) {
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  async function onSubmit(event) {
    event.preventDefault();
    if (!password) {
      setError("Escribe la contraseña nueva.");
      return;
    }
    if (password !== confirm) {
      setError("Las contraseñas no coinciden.");
      return;
    }
    setPending(true);
    setError("");
    try {
      await confirmPasswordReset({ token, newPassword: password });
      setDone(true);
    } catch (err) {
      setError(err.message);
    } finally {
      setPending(false);
    }
  }

  if (done) {
    return (
      <>
        <h1 className="display">Contraseña actualizada</h1>
        <p className="lead">
          Ya puedes iniciar sesión en la app de Conjuno con tu contraseña nueva.
        </p>
        <p className="auth-status auth-status-ok" role="status">
          Tu contraseña quedó actualizada.
        </p>
        <p className="auth-back">
          <Link to="/">Volver al inicio</Link>
        </p>
      </>
    );
  }

  return (
    <>
      <h1 className="display">Elige una contraseña nueva</h1>
      <p className="lead">
        Escribe la contraseña nueva y confírmala para terminar el
        restablecimiento.
      </p>
      <form className="auth-card" onSubmit={onSubmit} noValidate>
        <div className="auth-field">
          <label htmlFor="reset-password">Contraseña nueva</label>
          <input
            id="reset-password"
            name="new_password"
            type="password"
            autoComplete="new-password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            disabled={pending}
            required
          />
        </div>
        <div className="auth-field">
          <label htmlFor="reset-password-confirm">Confirmar contraseña</label>
          <input
            id="reset-password-confirm"
            name="new_password_confirm"
            type="password"
            autoComplete="new-password"
            value={confirm}
            onChange={(event) => setConfirm(event.target.value)}
            disabled={pending}
            required
          />
        </div>
        {error ? (
          <p className="auth-status auth-status-error" role="alert">
            {error}
          </p>
        ) : null}
        <button className="btn btn-primary" type="submit" disabled={pending}>
          {pending ? "Guardando…" : "Guardar contraseña"}
        </button>
      </form>
      {error ? (
        <p className="auth-back">
          <Link to="/password/reset">Pedir un enlace nuevo</Link>
        </p>
      ) : null}
    </>
  );
}
