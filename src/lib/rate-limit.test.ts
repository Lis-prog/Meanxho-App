import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@/lib/db", () => ({
  prisma: {
    $executeRaw: vi.fn(),
    $queryRaw: vi.fn(),
  },
}));

import { prisma } from "@/lib/db";
import { rateLimit } from "@/lib/rate-limit";

describe("rateLimit", () => {
  beforeEach(() => {
    vi.mocked(prisma.$executeRaw).mockResolvedValue(0);
    vi.mocked(prisma.$queryRaw)
      .mockResolvedValueOnce([{ allowed: true }] as never)
      .mockResolvedValueOnce([{ allowed: false }] as never);
  });

  it("uses the shared database bucket result to allow or deny requests", async () => {
    await expect(rateLimit("login:email:test@example.com", 1, 60_000)).resolves.toBe(true);
    await expect(rateLimit("login:email:test@example.com", 1, 60_000)).resolves.toBe(false);

    expect(prisma.$queryRaw).toHaveBeenCalledTimes(2);
  });
});
