// Entry point for Node.js hosts that require a startup file (e.g. hPanel "Node.js Apps").
// Wraps scripts/start.mjs; requires `npm run build` to have been run first.
import("./scripts/start.mjs");
