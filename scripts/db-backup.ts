import { copyFile, mkdir } from "node:fs/promises";
import { dirname, join } from "node:path";

async function main() {
  const source = join(process.cwd(), "prisma", "dev.db");
  const timestamp = new Date().toISOString().replaceAll(":", "-").replaceAll(".", "-");
  const destination = join(process.cwd(), "data", "backups", `beyond4-${timestamp}.db`);
  await mkdir(dirname(destination), { recursive: true });
  await copyFile(source, destination);
  console.log(`Database backup created: ${destination}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
