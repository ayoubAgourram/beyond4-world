import { hash } from "bcryptjs";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const countrySeed = [
  ["morocco", "MA", "Morocco", "Maroc", "The Atlantic departure point for the first chapter.", "Le point de départ atlantique du premier chapitre.", 31.79, -7.09],
  ["mauritania", "MR", "Mauritania", "Mauritanie", "Atlantic dunes, desert horizons and a route still under assessment.", "Dunes atlantiques, horizons désertiques et itinéraire encore à l'étude.", 20.25, -10.33],
  ["senegal", "SN", "Senegal", "Sénégal", "A cultural and coastal chapter planned after detailed local research.", "Un chapitre culturel et côtier prévu après une étude locale approfondie.", 14.5, -14.45],
  ["gambia", "GM", "The Gambia", "Gambie", "A short river-country chapter around the Gambia River.", "Un court chapitre fluvial autour du fleuve Gambie.", 13.44, -15.31],
  ["cote-divoire", "CI", "Côte d'Ivoire", "Côte d'Ivoire", "Coastal landscapes, food and human encounters.", "Paysages côtiers, gastronomie et rencontres humaines.", 7.54, -5.55],
  ["ghana", "GH", "Ghana", "Ghana", "History, creativity and family learning along the Gulf of Guinea.", "Histoire, créativité et apprentissage familial le long du golfe de Guinée.", 7.95, -1.03],
  ["benin", "BJ", "Benin", "Bénin", "A compact cultural chapter with respect for living traditions.", "Un chapitre culturel compact, dans le respect des traditions vivantes.", 9.31, 2.32],
  ["gabon", "GA", "Gabon", "Gabon", "Rainforest, coast and a carefully assessed overland route.", "Forêt tropicale, côte et itinéraire terrestre évalué avec soin.", -0.8, 11.6],
  ["angola", "AO", "Angola", "Angola", "A long southern chapter shaped by coast, plateau and logistics.", "Un long chapitre austral entre côte, plateaux et logistique.", -11.2, 17.87],
  ["namibia", "NA", "Namibia", "Namibie", "Open space, desert ecosystems and family camping.", "Grands espaces, écosystèmes désertiques et camping familial.", -22.96, 18.49],
  ["south-africa", "ZA", "South Africa", "Afrique du Sud", "A southern turning point, never a promise of a fixed road connection.", "Un point de passage au sud, sans promesse d'itinéraire routier figé.", -30.56, 22.94],
  ["botswana", "BW", "Botswana", "Botswana", "A wildlife-focused chapter requiring responsible, approved guidance.", "Un chapitre consacré à la faune avec un accompagnement responsable et approuvé.", -22.33, 24.68],
  ["tanzania", "TZ", "Tanzania", "Tanzanie", "East African learning, landscapes and community encounters.", "Apprentissages, paysages et rencontres communautaires en Afrique de l'Est.", -6.37, 34.89],
  ["kenya", "KE", "Kenya", "Kenya", "A possible overland corridor approaching the expedition's final region.", "Un corridor terrestre possible vers la région finale de l'expédition.", 0.02, 37.91],
  ["egypt", "EG", "Egypt", "Égypte", "The planned northern destination, reached the long way around.", "La destination nord prévue, atteinte par le long chemin.", 26.82, 30.8],
] as const;

const articleSeed = [
  {
    slugEn: "why-we-are-travelling-across-africa-as-a-family",
    slugFr: "pourquoi-nous-voyageons-en-afrique-en-famille",
    titleEn: "Why We Are Travelling Across Africa as a Family",
    titleFr: "Pourquoi nous voyageons en Afrique en famille",
    excerptEn: "The questions, hopes and responsibilities behind the first Beyond4 expedition.",
    excerptFr: "Les questions, les espoirs et les responsabilités derrière la première expédition Beyond4.",
    category: "family-on-the-road",
    country: "morocco",
    featured: true,
    bodyEn: "## A journey designed around learning\n\nBeyond4 begins as a family project: to slow down, listen carefully and let a continent become a classroom without treating it as a backdrop.\n\nThis is preparation content, not a record of travel already completed. Every route, border and campsite will be reassessed with local information, safety needs and the children's wellbeing in mind.\n\n> The destination matters. The pace, the encounters and what we learn together matter more.",
    bodyFr: "## Un voyage pensé autour de l'apprentissage\n\nBeyond4 commence comme un projet familial : ralentir, écouter avec attention et laisser un continent devenir une salle de classe, sans jamais le réduire à un décor.\n\nCe contenu décrit une préparation, pas un voyage déjà accompli. Chaque itinéraire, frontière et bivouac sera réévalué avec les informations locales, la sécurité et le bien-être des enfants en tête.\n\n> La destination compte. Le rythme, les rencontres et ce que nous apprenons ensemble comptent davantage.",
  },
  {
    slugEn: "preparing-our-home-on-four-wheels",
    slugFr: "preparer-notre-maison-sur-quatre-roues",
    titleEn: "Preparing Our Home on Four Wheels",
    titleFr: "Préparer notre maison sur quatre roues",
    excerptEn: "A practical, family-first approach to choosing and preparing a long-range overland vehicle.",
    excerptFr: "Une approche familiale et pratique pour choisir et préparer un véhicule de long voyage.",
    category: "vehicle-and-equipment",
    country: "morocco",
    bodyEn: "## Build for use, not for spectacle\n\nOur vehicle planning starts with reliability, serviceability and simple systems. The final specification will follow independent mechanical inspections and real family testing.\n\n- Safe child seating\n- Accessible storage\n- Water and power discipline\n- Redundancy for essential safety systems\n- No unnecessary modifications",
    bodyFr: "## Construire pour l'usage, pas pour le spectacle\n\nLa préparation du véhicule commence par la fiabilité, la réparabilité et des systèmes simples. La configuration finale suivra des inspections mécaniques indépendantes et des essais réels en famille.\n\n- Sièges enfants sécurisés\n- Rangements accessibles\n- Gestion de l'eau et de l'énergie\n- Redondance des systèmes de sécurité essentiels\n- Aucune modification inutile",
  },
  {
    slugEn: "the-world-is-our-classroom",
    slugFr: "le-monde-est-notre-salle-de-classe",
    titleEn: "The World Is Our Classroom",
    titleFr: "Le monde est notre salle de classe",
    excerptEn: "How travel can support curiosity while keeping learning grounded, responsible and age-appropriate.",
    excerptFr: "Comment le voyage nourrit la curiosité tout en gardant un apprentissage ancré, responsable et adapté à l'âge.",
    category: "education-on-the-road",
    country: "senegal",
    featured: true,
    bodyEn: "## Curiosity before curriculum\n\nLearning on the road will combine normal academic continuity with journals, observation, language, maps, food and conversations. It will never replace safeguarding or qualified educational support.\n\nPlans will be adapted to an 8-year-old and a 4-year-old rather than expecting both children to learn in the same way.",
    bodyFr: "## La curiosité avant le programme\n\nL'apprentissage sur la route combinera continuité scolaire et carnets, observation, langues, cartes, cuisine et conversations. Il ne remplacera jamais la protection ni un accompagnement éducatif qualifié.\n\nLes plans seront adaptés à des enfants de 8 et 4 ans, sans attendre d'eux qu'ils apprennent de la même manière.",
  },
  {
    slugEn: "planning-the-route-from-morocco-to-egypt",
    slugFr: "planifier-l-itineraire-du-maroc-a-l-egypte",
    titleEn: "Planning the Route from Morocco to Egypt",
    titleFr: "Planifier l'itinéraire du Maroc à l'Égypte",
    excerptEn: "Why the map is provisional and how climate, safety, borders and family rhythms shape each decision.",
    excerptFr: "Pourquoi la carte est provisoire et comment climat, sécurité, frontières et rythme familial guident chaque décision.",
    category: "expedition-diaries",
    country: "mauritania",
    bodyEn: "## A direction, not a promise\n\nThe map presents a representative direction from Morocco toward Egypt. It is not a claim that every country is connected by a safe and available road.\n\nMaritime vehicle transport may be necessary. Excluded countries are never connected by fictional land segments, and all published location information is approved and delayed.",
    bodyFr: "## Une direction, pas une promesse\n\nLa carte montre une direction représentative du Maroc vers l'Égypte. Elle n'affirme pas que chaque pays est relié par une route sûre et accessible.\n\nLe transport maritime du véhicule pourra être nécessaire. Aucun segment terrestre fictif ne relie les pays exclus, et chaque information de lieu publiée est approuvée et différée.",
  },
  {
    slugEn: "camping-across-africa-equipment-checklist",
    slugFr: "camping-en-afrique-liste-de-materiel",
    titleEn: "Camping Across Africa: Our Equipment Checklist",
    titleFr: "Camping en Afrique : notre liste de matériel",
    excerptEn: "A working checklist built around sleep, water, food, shade, repair and responsible campcraft.",
    excerptFr: "Une liste évolutive autour du sommeil, de l'eau, de la cuisine, de l'ombre, des réparations et d'un camping responsable.",
    category: "camping",
    country: "namibia",
    bodyEn: "## Carry less, carry with purpose\n\nThe first equipment list prioritizes safety and calm family routines. It remains a planning document: every item must earn its space.\n\n- Reliable shelter and mosquito protection\n- Water storage and treatment\n- Shade and heat planning\n- Basic first-aid and fire safety\n- Repair kits matched to the vehicle\n- Pack-in, pack-out waste discipline",
    bodyFr: "## Emporter moins, emporter avec une raison\n\nLa première liste privilégie la sécurité et des routines familiales sereines. Elle reste un document de préparation : chaque objet doit justifier sa place.\n\n- Abri fiable et protection contre les moustiques\n- Stockage et traitement de l'eau\n- Ombre et gestion de la chaleur\n- Premiers secours et sécurité incendie\n- Réparations adaptées au véhicule\n- Discipline zéro déchet laissé sur place",
  },
  {
    slugEn: "how-we-are-budgeting-for-a-two-year-adventure",
    slugFr: "comment-nous-budgetons-une-aventure-de-deux-ans",
    titleEn: "How We Are Budgeting for a Two-Year Adventure",
    titleFr: "Comment nous budgètons une aventure de deux ans",
    excerptEn: "The categories, contingency planning and trade-offs behind a 12-to-24-month overland budget.",
    excerptFr: "Les catégories, la réserve de sécurité et les arbitrages d'un budget de voyage terrestre de 12 à 24 mois.",
    category: "travel-budget",
    country: "ghana",
    bodyEn: "## Budget for resilience\n\nThe budget is grouped by vehicle readiness, food and shelter, border and permit costs, health, education, connectivity and contingency. No expenditure figures are final.\n\nA transparent budget is useful only if it remains adaptable. Safety, fair local spending and the freedom to change course take priority over preserving an arbitrary daily average.",
    bodyFr: "## Budgéter pour la résilience\n\nLe budget se compose de la préparation du véhicule, nourriture et hébergement, frontières et permis, santé, éducation, connectivité et réserve. Aucun chiffre n'est définitif.\n\nUn budget transparent n'est utile que s'il reste adaptable. La sécurité, les dépenses locales équitables et la liberté de changer de cap priment sur une moyenne journalière arbitraire.",
  },
];

const productSeed = [
  ["tee", "Beyond4 Expedition Tee", "Tee Expédition Beyond4", "Apparel", 3900, "Expedition-weight tee concept with a quiet compass mark."],
  ["cap", "Beyond4 Explorer Cap", "Casquette Explorateur Beyond4", "Accessories", 3200, "Low-profile cap concept for long days outdoors."],
  ["hoodie", "Beyond4 Nomad Hoodie", "Sweat Nomade Beyond4", "Apparel", 7900, "Heavyweight travel hoodie concept in natural tones."],
  ["bottle", "Beyond4 Adventure Bottle", "Gourde Aventure Beyond4", "Camping Lifestyle", 2900, "Durable bottle concept designed around refill culture."],
  ["journal", "Beyond4 Journey Journal", "Carnet de Voyage Beyond4", "Travel Journals", 2400, "Lay-flat expedition journal with prompts for family reflection."],
  ["stickers", "Beyond4 Expedition Sticker Pack", "Pack d'Autocollants Expédition Beyond4", "Stickers", 1200, "A small set of provisional route and horizon graphics."],
] as const;

const platformSeed = [
  ["instagram", "Campaign mood: Atlantic road", "Ambiance campagne : route atlantique", "A curated placeholder image for the visual direction of the journey."],
  ["instagram", "Planning the family vehicle", "Préparer le véhicule familial", "A local demonstration card about equipment and preparation."],
  ["instagram", "The colors of the route", "Les couleurs de l'itinéraire", "A palette study inspired by coast, earth and horizon."],
  ["tiktok", "Thirty seconds of planning", "Trente secondes de préparation", "A vertical-format concept for concise expedition updates."],
  ["tiktok", "Packing for four", "Faire les sacs pour quatre", "A demonstration card for practical family travel content."],
  ["tiktok", "Map notes", "Notes de carte", "A visual concept for explaining provisional route decisions."],
  ["youtube", "Beyond4: the prologue", "Beyond4 : le prologue", "A placeholder for a future documentary introduction."],
  ["youtube", "Vehicle design notes", "Notes de préparation du véhicule", "A demonstration episode about needs-led vehicle planning."],
  ["youtube", "Learning on the road", "Apprendre sur la route", "A placeholder film about education and family travel."],
] as const;

async function main() {
  const adminPassword = process.env.ADMIN_PASSWORD;
  const adminEmail = process.env.ADMIN_EMAIL ?? "admin@beyond4.local";
  if (!adminPassword) {
    throw new Error("ADMIN_PASSWORD is required to seed the local administrator. Copy .env.example to .env and set a strong value.");
  }

  await prisma.adminUser.upsert({
    where: { email: adminEmail },
    update: { name: process.env.ADMIN_NAME ?? "Beyond4 Administrator", active: true },
    create: {
      email: adminEmail,
      name: process.env.ADMIN_NAME ?? "Beyond4 Administrator",
      passwordHash: await hash(adminPassword, 12),
    },
  });

  const expedition = await prisma.expedition.upsert({
    where: { slug: "african-expedition" },
    update: {},
    create: {
      id: "expedition-africa",
      slug: "african-expedition",
      nameEn: "The African Expedition",
      nameFr: "L'Expédition Africaine",
      summaryEn: "A 12-to-24-month family overland journey from Morocco to Egypt, planned with care and respect.",
      summaryFr: "Un voyage familial terrestre de 12 à 24 mois du Maroc à l'Égypte, planifié avec soin et respect.",
      sloganEn: "From Morocco to Egypt. The long way around.",
      sloganFr: "Du Maroc à l'Égypte. Le chemin le plus long.",
      isCurrent: true,
      status: "PUBLISHED",
      coverImage: "/images/hero-expedition.svg",
    },
  });

  await prisma.expeditionStatistics.upsert({
    where: { expeditionId: expedition.id },
    update: {},
    create: { expeditionId: expedition.id },
  });

  for (const [index, row] of countrySeed.entries()) {
    const [slug, isoCode, nameEn, nameFr, summaryEn, summaryFr, latitude, longitude] = row;
    await prisma.country.upsert({
      where: { slug },
      update: { displayOrder: index + 1, status: "PLANNED", latitude, longitude },
      create: {
        id: `country-${slug}`,
        expeditionId: expedition.id,
        slug,
        isoCode,
        nameEn,
        nameFr,
        summaryEn,
        summaryFr,
        latitude,
        longitude,
        displayOrder: index + 1,
        status: "PLANNED",
        provisional: true,
        coverImage: "/images/story-horizon.svg",
      },
    });
  }

  const categorySeed = [
    ["expedition-diaries", "Expedition Diaries", "Carnets d'expédition"],
    ["family-on-the-road", "Family on the Road", "Famille sur la route"],
    ["african-cultures", "African Cultures", "Cultures africaines"],
    ["overlanding", "Overlanding", "Voyage terrestre"],
    ["camping", "Camping", "Camping"],
    ["food-and-traditions", "Food and Traditions", "Cuisine et traditions"],
    ["travel-budget", "Travel Budget", "Budget de voyage"],
    ["education-on-the-road", "Education on the Road", "Éducation sur la route"],
    ["vehicle-and-equipment", "Vehicle and Equipment", "Véhicule et équipement"],
    ["travel-tips", "Travel Tips", "Conseils de voyage"],
  ] as const;
  for (const [slug, nameEn, nameFr] of categorySeed) {
    await prisma.category.upsert({ where: { slug }, update: { nameEn, nameFr }, create: { slug, nameEn, nameFr } });
  }

  const tagSeed = [
    ["planning", "Planning", "Préparation"],
    ["family", "Family", "Famille"],
    ["africa", "Africa", "Afrique"],
    ["overland", "Overland", "Voyage terrestre"],
    ["learning", "Learning", "Apprentissage"],
    ["camping", "Camping", "Camping"],
  ] as const;
  for (const [slug, nameEn, nameFr] of tagSeed) {
    await prisma.tag.upsert({ where: { slug }, update: { nameEn, nameFr }, create: { slug, nameEn, nameFr } });
  }

  const categories = await prisma.category.findMany();
  const countries = await prisma.country.findMany();
  const tags = await prisma.tag.findMany();
  const categoryBySlug = new Map(categories.map((item) => [item.slug, item.id]));
  const countryBySlug = new Map(countries.map((item) => [item.slug, item.id]));
  const tagIds = tags.map((item) => item.id);

  for (const [index, article] of articleSeed.entries()) {
    const id = `demo-article-${index + 1}`;
    await prisma.article.upsert({
      where: { id },
      update: {
        status: "PUBLISHED",
        featured: article.featured ?? index === 0,
        featuredImage: `/images/article-${(index % 3) + 1}.svg`,
        categories: {
          deleteMany: {},
          create: [{ categoryId: categoryBySlug.get(article.category)! }],
        },
        countries: {
          deleteMany: {},
          create: [{ countryId: countryBySlug.get(article.country)! }],
        },
        tags: {
          deleteMany: {},
          create: tagIds.slice(index % 2, (index % 2) + 3).map((tagId) => ({ tagId })),
        },
      },
      create: {
        id,
        expeditionId: expedition.id,
        featuredImage: `/images/article-${(index % 3) + 1}.svg`,
        featuredImageAlt: "Provisional Beyond4 landscape artwork",
        status: "PUBLISHED",
        featured: article.featured ?? index === 0,
        isDemo: true,
        publishedAt: new Date(Date.UTC(2026, 0, 18 - index * 3, 9)),
        categories: { create: [{ categoryId: categoryBySlug.get(article.category)! }] },
        countries: { create: [{ countryId: countryBySlug.get(article.country)! }] },
        tags: { create: tagIds.slice(index % 2, (index % 2) + 3).map((tagId) => ({ tagId })) },
      },
    });

    await prisma.articleTranslation.upsert({
      where: { articleId_locale: { articleId: id, locale: "en" } },
      update: { slug: article.slugEn, title: article.titleEn, excerpt: article.excerptEn, body: article.bodyEn, readingMinutes: 4 + (index % 3) },
      create: { articleId: id, locale: "en", slug: article.slugEn, title: article.titleEn, excerpt: article.excerptEn, body: article.bodyEn, readingMinutes: 4 + (index % 3) },
    });
    await prisma.articleTranslation.upsert({
      where: { articleId_locale: { articleId: id, locale: "fr" } },
      update: { slug: article.slugFr, title: article.titleFr, excerpt: article.excerptFr, body: article.bodyFr, readingMinutes: 4 + (index % 3) },
      create: { articleId: id, locale: "fr", slug: article.slugFr, title: article.titleFr, excerpt: article.excerptFr, body: article.bodyFr, readingMinutes: 4 + (index % 3) },
    });
  }

  const checkpoints = [
    ["morocco-departure", "Morocco departure region", "A broad, provisional departure area. Exact locations are never published.", "country-morocco", 31.79, -7.09],
    ["atlantic-planning", "Atlantic planning corridor", "A route-planning checkpoint pending local verification.", "country-mauritania", 20.25, -10.33],
    ["gulf-of-guinea", "Gulf of Guinea learning chapter", "A provisional regional marker, not a campsite or live location.", "country-ghana", 7.95, -1.03],
    ["southern-turn", "Southern turning chapter", "A conceptual southern waypoint subject to maritime and overland assessment.", "country-south-africa", -30.56, 22.94],
    ["egypt-destination", "Egypt destination region", "A broad destination region presented as planning information only.", "country-egypt", 26.82, 30.8],
  ] as const;
  for (const [index, checkpoint] of checkpoints.entries()) {
    const [slug, name, description, countryId, latitude, longitude] = checkpoint;
    await prisma.routeCheckpoint.upsert({
      where: { slug },
      update: { displayOrder: index + 1 },
      create: { id: `checkpoint-${slug}`, expeditionId: expedition.id, countryId, slug, name, description, latitude, longitude, latitudeArea: latitude, longitudeArea: longitude, status: "PLANNED", provisional: true, published: true, displayOrder: index + 1 },
    });
  }

  const segmentPairs = [
    ["morocco", "mauritania", "ROAD"], ["mauritania", "senegal", "ROAD"], ["senegal", "gambia", "ROAD"],
    ["gambia", "cote-divoire", "ROAD"], ["cote-divoire", "ghana", "ROAD"], ["ghana", "benin", "ROAD"],
    ["benin", "gabon", "ROAD"], ["gabon", "angola", "ROAD"], ["angola", "namibia", "ROAD"],
    ["namibia", "south-africa", "ROAD"], ["south-africa", "botswana", "ROAD"], ["botswana", "tanzania", "ROAD"],
    ["tanzania", "kenya", "ROAD"], ["kenya", "egypt", "MARITIME"],
  ] as const;
  for (const [index, pair] of segmentPairs.entries()) {
    const [from, to, routeType] = pair;
    const id = `segment-${from}-${to}`;
    await prisma.routeSegment.upsert({
      where: { id },
      update: {},
      create: {
        id,
        expeditionId: expedition.id,
        fromCountryId: `country-${from}`,
        toCountryId: `country-${to}`,
        routeType,
        status: "PLANNED",
        noteEn: routeType === "MARITIME" ? "Vehicle transport at sea is shown separately and remains subject to route verification." : "Provisional route direction only; local conditions may require alternatives.",
        noteFr: routeType === "MARITIME" ? "Le transport maritime du véhicule est distinct et reste à vérifier." : "Direction provisoire uniquement ; les conditions locales pourront imposer des alternatives.",
        geometry: JSON.stringify([]),
        displayOrder: index + 1,
      },
    });
  }

  const productCategories = [
    ["apparel", "Apparel", "Vêtements"], ["accessories", "Accessories", "Accessoires"],
    ["camping-lifestyle", "Camping Lifestyle", "Art de vivre camping"], ["travel-journals", "Travel Journals", "Carnets de voyage"],
    ["stickers", "Stickers", "Autocollants"], ["expedition-collections", "Expedition Collections", "Collections expédition"],
  ] as const;
  for (const [slug, nameEn, nameFr] of productCategories) {
    await prisma.productCategory.upsert({ where: { slug }, update: { nameEn, nameFr }, create: { slug, nameEn, nameFr } });
  }
  const productCategoryRows = await prisma.productCategory.findMany();
  const productCategoryByName = new Map(productCategoryRows.map((item) => [item.nameEn, item.id]));
  for (const [index, row] of productSeed.entries()) {
    const [key, nameEn, nameFr, categoryName, priceCents, description] = row;
    await prisma.product.upsert({
      where: { slug: `beyond4-${key}` },
      update: {},
      create: {
        id: `demo-product-${key}`,
        slug: `beyond4-${key}`,
        categoryId: productCategoryByName.get(categoryName)!,
        nameEn,
        nameFr,
        shortDescriptionEn: description,
        shortDescriptionFr: `Concept de démonstration : ${description}`,
        descriptionEn: `${description} This concept is not available for purchase and does not represent a completed merchandise launch.`,
        descriptionFr: `${description} Ce concept n'est pas disponible à l'achat et ne constitue pas un lancement commercial finalisé.`,
        priceCents,
        mainImage: `/images/product-${index + 1}.svg`,
        additionalImages: "[]",
        availableColors: JSON.stringify(["Expedition Green", "Safari Sand", "Charcoal"]),
        availableSizes: key === "tee" || key === "hoodie" ? JSON.stringify(["S", "M", "L", "XL"]) : "[]",
        featured: index < 3,
        availability: "COMING_SOON",
        status: "PUBLISHED",
        isDemo: true,
      },
    });
  }

  for (const [index, row] of platformSeed.entries()) {
    const [platform, titleEn, titleFr, descriptionEn] = row;
    await prisma.socialPublication.upsert({
      where: { id: `demo-social-${index + 1}` },
      update: {},
      create: {
        id: `demo-social-${index + 1}`,
        platform: platform.toUpperCase() as "INSTAGRAM" | "TIKTOK" | "YOUTUBE",
        titleEn,
        titleFr,
        descriptionEn,
        descriptionFr: "Carte de démonstration locale. Aucun compte ou engagement n'est simulé.",
        thumbnail: `/images/social-${(index % 3) + 1}.svg`,
        externalUrl: null,
        publicationDate: new Date(Date.UTC(2026, 0, 20 - index)),
        featured: index < 3,
        status: "PUBLISHED",
        displayOrder: index + 1,
        isDemo: true,
      },
    });
  }

  await prisma.siteSettings.upsert({
    where: { id: "site" },
    update: {},
    create: {
      id: "site",
      brandName: "Beyond4",
      primarySlogan: "Four lives. Endless horizons.",
      secondarySlogan: "Go beyond. Together.",
      heroHeadlineEn: "Four lives. Endless horizons.",
      heroHeadlineFr: "Quatre vies. Des horizons infinis.",
      heroSupportingEn: "One family. One vehicle. An extraordinary journey across Africa.",
      heroSupportingFr: "Une famille. Un véhicule. Un voyage extraordinaire à travers l'Afrique.",
      heroImage: "/images/hero-expedition.svg",
      logoLight: "/branding/beyond4-light.svg",
      logoDark: "/branding/beyond4-dark.svg",
      contactEmail: "hello@beyond4.world",
      featuredArticleId: "demo-article-1",
      featuredProductId: "demo-product-tee",
    },
  });

  console.log("Beyond4 seed completed: 1 expedition, 15 countries, 6 articles, 9 social cards and 6 product concepts.");
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
