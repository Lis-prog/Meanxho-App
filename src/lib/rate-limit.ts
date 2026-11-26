import { createHash } from "crypto";
import { prisma } from "@/lib/db";

let lastCleanupAt = 0;

export async function rateLimit(key: string, limit: number, windowMs: number): Promise<boolean> {
  const now = new Date();
  if (now.getTime() - lastCleanupAt >= 60 * 60 * 1000) {
    await prisma.$executeRaw`DELETE FROM "RateLimitBucket" WHERE "resetAt" <= ${now}`;
    lastCleanupAt = now.getTime();
  }

  const keyHash = createHash("sha256").update(key).digest("hex");
  const resetAt = new Date(now.getTime() + windowMs);
  const rows = await prisma.$queryRaw<Array<{ allowed: boolean }>>`
    INSERT INTO "RateLimitBucket" ("key", "count", "resetAt")
    VALUES (${keyHash}, 1, ${resetAt})
    ON CONFLICT ("key") DO UPDATE SET
      "count" = CASE
        WHEN "RateLimitBucket"."resetAt" <= ${now} THEN 1
        ELSE LEAST("RateLimitBucket"."count" + 1, ${limit + 1})
      END,
      "resetAt" = CASE
        WHEN "RateLimitBucket"."resetAt" <= ${now} THEN ${resetAt}
        ELSE "RateLimitBucket"."resetAt"
      END
    RETURNING ("count" <= ${limit}) AS "allowed"
  `;
  if (!rows[0]) throw new Error("Rate limit query did not return a result");
  return rows[0].allowed;
}
