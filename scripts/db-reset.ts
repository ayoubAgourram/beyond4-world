import { execFileSync } from "node:child_process";

if (process.env.BEYOND4_CONFIRM_RESET !== "YES") {
  console.error("Destructive reset blocked. Set BEYOND4_CONFIRM_RESET=YES in the same PowerShell command to continue.");
  process.exit(1);
}

execFileSync(process.platform === "win32" ? "npx.cmd" : "npx", ["prisma", "migrate", "reset", "--force"], {
  stdio: "inherit",
  env: process.env,
});
