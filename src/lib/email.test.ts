import { afterEach, describe, expect, it, vi } from "vitest";
import { EmailDeliveryError, sendPasswordResetEmail } from "@/lib/email";

describe("sendPasswordResetEmail", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
  });

  it("sends a reset link through Resend without returning or logging the token", async () => {
    vi.stubEnv("RESEND_API_KEY", "test-api-key");
    vi.stubEnv("RESET_EMAIL_FROM", "Menaxho <noreply@example.com>");
    vi.stubEnv("APP_ORIGIN", "https://menaxho.example");
    vi.stubEnv("NODE_ENV", "production");
    const fetchMock = vi.fn().mockResolvedValue(new Response(null, { status: 200 }));
    vi.stubGlobal("fetch", fetchMock);

    await sendPasswordResetEmail("person@example.com", "secret-token");

    expect(fetchMock).toHaveBeenCalledOnce();
    const body = JSON.parse(fetchMock.mock.calls[0][1].body);
    expect(body.to).toEqual(["person@example.com"]);
    expect(body.text).toContain("https://menaxho.example/reset-password?token=secret-token");
  });

  it("reports provider failures without including the reset token", async () => {
    vi.stubEnv("RESEND_API_KEY", "test-api-key");
    vi.stubEnv("RESET_EMAIL_FROM", "Menaxho <noreply@example.com>");
    vi.stubEnv("APP_ORIGIN", "https://menaxho.example");
    vi.stubEnv("NODE_ENV", "production");
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(null, { status: 503 })));

    await expect(sendPasswordResetEmail("person@example.com", "secret-token")).rejects.toMatchObject({
      name: "EmailDeliveryError",
      status: 503,
      message: "Password reset email delivery failed",
    });
  });

  it("rejects a non-HTTPS production origin", async () => {
    vi.stubEnv("RESEND_API_KEY", "test-api-key");
    vi.stubEnv("RESET_EMAIL_FROM", "Menaxho <noreply@example.com>");
    vi.stubEnv("APP_ORIGIN", "http://menaxho.example");
    vi.stubEnv("NODE_ENV", "production");

    await expect(sendPasswordResetEmail("person@example.com", "secret-token")).rejects.toBeInstanceOf(
      EmailDeliveryError,
    );
  });
});
