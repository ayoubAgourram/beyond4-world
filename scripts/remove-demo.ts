import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  await prisma.$transaction([
    prisma.socialPublication.deleteMany({ where: { isDemo: true } }),
    prisma.product.deleteMany({ where: { isDemo: true } }),
    prisma.article.deleteMany({ where: { isDemo: true } }),
    prisma.mediaAsset.deleteMany({ where: { isDemo: true } }),
  ]);
  console.log("Demo-only social content, products, articles, and media records removed. Settings and route planning records were preserved.");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
}).finally(() => prisma.$disconnect());
