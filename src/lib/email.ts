export class EmailDeliveryError extends Error {
  constructor(readonly status: number | null) {
    super("Password reset email delivery failed");
    this.name = "EmailDeliveryError";
  }
}

export async function sendPasswordResetEmail(email: string, token: string): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESET_EMAIL_FROM;
  const appOrigin = process.env.APP_ORIGIN;
  if (!apiKey || !from || !appOrigin) throw new EmailDeliveryError(null);

  let resetUrl: URL;
  try {
    const origin = new URL(appOrigin);
    if (process.env.NODE_ENV === "production" && origin.protocol !== "https:") {
      throw new Error("Production app origin must use HTTPS");
    }
    resetUrl = new URL("/reset-password", origin.origin);
  } catch {
    throw new EmailDeliveryError(null);
  }
  resetUrl.searchParams.set("token", token);

  let response: Response;
  try {
    response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [email],
        subject: "Reset your Menaxho password",
        text: `Use this link to reset your password. It expires in one hour:\n\n${resetUrl.toString()}`,
        html: `<p>Use this link to reset your password. It expires in one hour:</p><p><a href="${resetUrl.toString()}">Reset password</a></p>`,
      }),
    });
  } catch {
    throw new EmailDeliveryError(null);
  }

  if (!response.ok) throw new EmailDeliveryError(response.status);
}
