import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("next/headers", () => ({
  cookies: vi.fn(),
  headers: vi.fn(),
}));
vi.mock("next/navigation", () => ({
  redirect: vi.fn((path: string) => {
    throw new Error(`REDIRECT:${path}`);
  }),
}));
vi.mock("@/lib/current-user", () => ({
  getCurrentUser: vi.fn(),
}));
vi.mock("@/lib/db", () => ({
  prisma: {
    user: {
      update: vi.fn(),
    },
  },
}));

import { cookies } from "next/headers";
import { getCurrentUser } from "@/lib/current-user";
import { prisma } from "@/lib/db";
import { SESSION_COOKIE } from "@/lib/session";
import { logoutAction } from "@/server/auth";

describe("logoutAction", () => {
  let deleteCookie: ReturnType<typeof vi.fn>;

  beforeEach(() => {
    vi.clearAllMocks();
    deleteCookie = vi.fn();
    vi.mocked(cookies).mockResolvedValue({
      delete: deleteCookie,
    } as unknown as Awaited<ReturnType<typeof cookies>>);
    vi.mocked(getCurrentUser).mockResolvedValue({ id: "user-1" } as Awaited<
      ReturnType<typeof getCurrentUser>
    >);
    vi.mocked(prisma.user.update).mockResolvedValue({} as never);
  });

  it("revokes all active sessions before clearing the current session cookie", async () => {
    await expect(logoutAction()).rejects.toThrow("REDIRECT:/");

    expect(prisma.user.update).toHaveBeenCalledWith({
      where: { id: "user-1" },
      data: { sessionVersion: { increment: 1 } },
    });
    expect(deleteCookie).toHaveBeenCalledWith(SESSION_COOKIE);
  });

  it("clears the cookie when no valid session exists", async () => {
    vi.mocked(getCurrentUser).mockResolvedValue(null);

    await expect(logoutAction()).rejects.toThrow("REDIRECT:/");

    expect(prisma.user.update).not.toHaveBeenCalled();
    expect(deleteCookie).toHaveBeenCalledWith(SESSION_COOKIE);
  });
});
