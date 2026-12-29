import assert from "node:assert/strict";
import { afterEach, describe, it } from "node:test";
import {
  RESET_CONFIRM_URL,
  RESET_REQUEST_URL,
  confirmPasswordReset,
  requestPasswordReset,
} from "./passwordReset.js";
import { resetTokenFromSearch } from "../passwordResetToken.js";

const originalFetch = globalThis.fetch;

afterEach(() => {
  globalThis.fetch = originalFetch;
});

function jsonResponse(status, body) {
  return new Response(body == null ? "" : JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

describe("resetTokenFromSearch", () => {
  it("returns an empty string when the email link has no token", () => {
    assert.equal(resetTokenFromSearch(new URLSearchParams("")), "");
    assert.equal(resetTokenFromSearch(new URLSearchParams("token=")), "");
    assert.equal(resetTokenFromSearch(new URLSearchParams("token=%20")), "");
  });

  it("reads the token from the reset link query", () => {
    assert.equal(
      resetTokenFromSearch(new URLSearchParams("token=abc123")),
      "abc123",
    );
  });
});

describe("requestPasswordReset", () => {
  it("posts email only and returns the generic 202 message", async () => {
    const calls = [];
    globalThis.fetch = async (url, options) => {
      calls.push({ url, options });
      return jsonResponse(202, { message: "Solicitud recibida." });
    };

    const message = await requestPasswordReset("persona@example.com");

    assert.equal(message, "Solicitud recibida.");
    assert.equal(calls.length, 1);
    assert.equal(calls[0].url, RESET_REQUEST_URL);
    assert.equal(calls[0].url, "https://api.conjuno.com/api/v1/auth/password/reset");
    assert.equal(calls[0].options.method, "POST");
    assert.deepEqual(JSON.parse(calls[0].options.body), {
      email: "persona@example.com",
    });
  });

  it("surfaces the API error without inventing account existence", async () => {
    globalThis.fetch = async () =>
      jsonResponse(400, {
        message: "Introduzca una dirección de correo electrónico válida.",
        error: "bad_request",
      });

    await assert.rejects(
      () => requestPasswordReset("no-es-correo"),
      (err) => {
        assert.equal(
          err.message,
          "Introduzca una dirección de correo electrónico válida.",
        );
        assert.equal(err.status, 400);
        assert.equal(err.error, "bad_request");
        return true;
      },
    );
  });
});

describe("confirmPasswordReset", () => {
  it("posts token and new_password and accepts 204", async () => {
    const calls = [];
    globalThis.fetch = async (url, options) => {
      calls.push({ url, options });
      return new Response(null, { status: 204 });
    };

    await confirmPasswordReset({
      token: "token-del-correo",
      newPassword: "clave-nueva",
    });

    assert.equal(calls.length, 1);
    assert.equal(calls[0].url, RESET_CONFIRM_URL);
    assert.equal(
      calls[0].url,
      "https://api.conjuno.com/api/v1/auth/password/confirm",
    );
    assert.deepEqual(JSON.parse(calls[0].options.body), {
      token: "token-del-correo",
      new_password: "clave-nueva",
    });
    assert.equal(
      Object.hasOwn(JSON.parse(calls[0].options.body), "newPassword"),
      false,
    );
  });

  it("shows the API message when the token is invalid or expired", async () => {
    globalThis.fetch = async () =>
      jsonResponse(400, {
        message: "El enlace de restablecimiento no es válido.",
        error: "bad_request",
      });

    await assert.rejects(
      () =>
        confirmPasswordReset({
          token: "vencido",
          newPassword: "clave-nueva",
        }),
      (err) => {
        assert.equal(err.message, "El enlace de restablecimiento no es válido.");
        assert.equal(err.status, 400);
        return true;
      },
    );
  });
});
