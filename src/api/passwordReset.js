const API_BASE = "https://api.conjuno.com/api/v1";

export const RESET_REQUEST_URL = `${API_BASE}/auth/password/reset`;
export const RESET_CONFIRM_URL = `${API_BASE}/auth/password/confirm`;

export class PasswordResetError extends Error {
  constructor(message, { status = 0, error = "" } = {}) {
    super(message);
    this.name = "PasswordResetError";
    this.status = status;
    this.error = error;
  }
}

function messageFromBody(body, fallback) {
  if (!body || typeof body !== "object") return fallback;
  if (typeof body.message === "string" && body.message.trim()) {
    return body.message.trim();
  }
  if (typeof body.error === "string" && body.error.trim()) {
    return body.error.trim();
  }
  if (typeof body.detail === "string" && body.detail.trim()) {
    return body.detail.trim();
  }
  return fallback;
}

async function readBody(response) {
  const text = await response.text();
  if (!text) return null;
  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
}

async function postJson(url, payload) {
  let response;
  try {
    response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(payload),
    });
  } catch {
    throw new PasswordResetError(
      "No se pudo completar la solicitud. Inténtalo de nuevo.",
    );
  }

  const body = await readBody(response);
  return { response, body };
}

export async function requestPasswordReset(email) {
  const { response, body } = await postJson(RESET_REQUEST_URL, { email });
  if (response.status === 202) {
    return messageFromBody(body, "Solicitud recibida.");
  }
  throw new PasswordResetError(
    messageFromBody(body, "No se pudo enviar la solicitud. Inténtalo de nuevo."),
    { status: response.status, error: body?.error || "" },
  );
}

export async function confirmPasswordReset({ token, newPassword }) {
  const { response, body } = await postJson(RESET_CONFIRM_URL, {
    token,
    new_password: newPassword,
  });
  if (response.status === 204) {
    return;
  }
  throw new PasswordResetError(
    messageFromBody(
      body,
      "No se pudo actualizar la contraseña. Inténtalo de nuevo.",
    ),
    { status: response.status, error: body?.error || "" },
  );
}
