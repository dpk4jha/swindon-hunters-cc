// Portable start: honours PORT/HOSTNAME for Hostinger, Docker and Cloud Run alike.
import { spawn } from "node:child_process";
import { existsSync } from "node:fs";

const port = process.env.PORT || "3000";
const hostname = process.env.BIND_HOST || "0.0.0.0";
const standalone = ".next/standalone/server.js";

const child = existsSync(standalone)
  ? spawn(process.execPath, [standalone], {
      stdio: "inherit",
      env: { ...process.env, PORT: port, HOSTNAME: hostname },
    })
  : spawn(process.execPath, ["node_modules/next/dist/bin/next", "start", "-p", port, "-H", hostname], {
      stdio: "inherit",
    });

for (const signal of ["SIGINT", "SIGTERM"]) {
  process.on(signal, () => child.kill(signal));
}
child.on("exit", (code) => process.exit(code ?? 0));
