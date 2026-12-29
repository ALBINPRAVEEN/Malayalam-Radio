import { mkdir, copyFile } from "node:fs/promises";
await mkdir("site/vendor", { recursive: true });
await copyFile("node_modules/hls.js/dist/hls.mjs", "site/vendor/hls.mjs");
