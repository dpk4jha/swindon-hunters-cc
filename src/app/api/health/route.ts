import { logger } from "@/lib/logger";
import { getHealthStatus } from "@/modules/health/health";

export const dynamic = "force-dynamic";

export function GET() {
  logger.debug("health check");
  return Response.json(getHealthStatus(), {
    headers: { "Cache-Control": "no-store" },
  });
}
