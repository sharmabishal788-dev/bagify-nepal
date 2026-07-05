import "dotenv/config";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createClient } from "next-sanity";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.join(__dirname, "..");

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2024-01-01";
const token = process.env.SANITY_API_TOKEN;

if (!projectId || !token) {
  console.error(
    "Missing NEXT_PUBLIC_SANITY_PROJECT_ID or SANITY_API_TOKEN in .env.local.\n" +
      "Create a write token at https://www.sanity.io/manage/project/" +
      (projectId || "<your-project-id>") +
      "/api#tokens and add it as SANITY_API_TOKEN in .env.local."
  );
  process.exit(1);
}

const client = createClient({ projectId, dataset, apiVersion, token, useCdn: false });

const categories = [
  { _id: "category-backpack", _type: "category", title: "Backpack", slug: { _type: "slug", current: "backpack" } },
  { _id: "category-side-bag", _type: "category", title: "Side Bag", slug: { _type: "slug", current: "side-bag" } },
  { _id: "category-duffle", _type: "category", title: "Duffle", slug: { _type: "slug", current: "duffle" } },
];

const products = [
  {
    slug: "urban-nomad",
    name: "Urban Nomad",
    tagline: "Move Light. Carry More. Conquer Every Day.",
    price: 2499,
    categoryId: "category-backpack",
    imageFile: "urban-nomad.png",
    description:
      "A rugged everyday backpack built for the city and beyond. Roomy main compartment, easy-access front and side pockets, and a durable water-resistant shell that keeps your gear safe on the move.",
    features: ["Spacious main compartment", "Multiple pockets", "Water resistant", "Durable & strong"],
    stock: 25,
    featured: true,
  },
  {
    slug: "urban-ranger",
    name: "Urban Ranger",
    tagline: "Carry More. Conquer Every Day.",
    price: 2499,
    categoryId: "category-backpack",
    imageFile: "urban-ranger.png",
    description:
      "A leather-textured rucksack with a dedicated laptop compartment and twin buckled front pockets. Built for daily hustle without compromising on style.",
    features: ["Laptop compartment", "Multiple pockets", "Water resistant", "Durable & strong"],
    stock: 20,
    featured: true,
  },
  {
    slug: "urban-explorer",
    name: "Urban Explorer",
    tagline: "Designed for Everyday Adventures.",
    price: 1499,
    categoryId: "category-backpack",
    imageFile: "urban-explorer.png",
    description:
      "A tie-dye everyday backpack with breathable mesh side pockets. Light, expressive, and ready for whatever the day throws at you.",
    features: ["Laptop sleeve", "Protective shell", "Durable & strong"],
    stock: 30,
    featured: false,
  },
  {
    slug: "gobag",
    name: "Go Bag",
    tagline: "Built for Everyday Hustle.",
    price: 1999,
    categoryId: "category-backpack",
    imageFile: "gobag.png",
    description:
      "A roll-top backpack with premium buckles and a padded back panel. Expandable capacity for whatever the hustle demands.",
    features: ["Laptop compartment", "Multiple pockets", "Premium buckles", "Durable & strong"],
    stock: 18,
    featured: true,
  },
  {
    slug: "side-bag-drifter",
    name: "Side Bag Drifter",
    tagline: "Carry Smart. Move Freely.",
    price: 999,
    categoryId: "category-side-bag",
    imageFile: "side-bag-drifter.png",
    description:
      "Your everyday companion for hands-free convenience and on-the-go style. Well-organised pockets, an adjustable strap, and a slim, sling-ready profile.",
    features: ["Multiple compartments", "Adjustable strap", "Durable built", "Lightweight design"],
    stock: 25,
    featured: false,
  },
  {
    slug: "sweet-carry",
    name: "Sweet Carry",
    tagline: "Cute Outside. Confident Inside.",
    price: 1999,
    categoryId: "category-backpack",
    imageFile: "sweet-carry.png",
    description:
      "A perfect everyday backpack for girls and young dreamers, with a roomy main compartment and smart pockets for quick access to the essentials.",
    features: ["Spacious compartment", "Smart pockets", "Lightweight design"],
    stock: 22,
    featured: false,
  },
  {
    slug: "mini-dreamer",
    name: "Mini Dreamer",
    tagline: "Carry Joy. Dream Big.",
    price: 999,
    categoryId: "category-duffle",
    imageFile: "mini-dreamer.png",
    description:
      "A cute and comfy mini duffle for girls and kids, perfect for school, outings, sleepovers and every little adventure. Spacious interior, smooth zippers.",
    features: ["Spacious interior", "Smooth zipper", "Lightweight", "Perfect size"],
    stock: 20,
    featured: false,
  },
  {
    slug: "city-traveler",
    name: "City Traveller",
    tagline: "Your Journey. Your Style.",
    price: 1999,
    categoryId: "category-backpack",
    imageFile: "city-traveler.png",
    description:
      "A versatile backpack for everyone — perfect for work, travel, college and everyday adventures. Roomy interior with smooth, easy-glide zippers.",
    features: ["Spacious interior", "Smooth zippers", "Multiple pockets", "Durable & strong"],
    stock: 24,
    featured: false,
  },
  {
    slug: "urban-voyager",
    name: "Urban Voyager",
    tagline: "Carry Light. Move Freely.",
    price: 999,
    categoryId: "category-side-bag",
    imageFile: "urban-voyager.png",
    description:
      "Sleek, stylish and built for every journey. Your essentials, always within reach wherever life takes you.",
    features: ["Smart storage", "Durable & reliable", "Adjustable fit", "Quality zippers"],
    stock: 30,
    featured: false,
  },
];

const testimonials = [
  {
    _id: "testimonial-1",
    name: "Sujata K., Kathmandu",
    message:
      "The Urban Nomad has survived two years of daily college commutes and still looks brand new. Worth every rupee.",
    rating: 5,
  },
  {
    _id: "testimonial-2",
    name: "Rohan T., Pokhara",
    message:
      "Ordered on WhatsApp and had the Go Bag delivered in two days. The build quality is way above the price point.",
    rating: 5,
  },
  {
    _id: "testimonial-3",
    name: "Anisha M., Lalitpur",
    message:
      "Bought the Sweet Carry for my daughter — she loves it and it's held up perfectly through the school year.",
    rating: 4,
  },
];

async function uploadImage(filename) {
  const filePath = path.join(rootDir, "public", "images", filename);
  const buffer = fs.readFileSync(filePath);
  return client.assets.upload("image", buffer, { filename });
}

async function run() {
  console.log(`Seeding dataset "${dataset}" on project "${projectId}"...`);

  console.log("Creating categories...");
  for (const category of categories) {
    await client.createOrReplace(category);
    console.log(`  -> ${category.title}`);
  }

  console.log("Uploading product images & creating products...");
  for (const p of products) {
    const asset = await uploadImage(p.imageFile);
    await client.createOrReplace({
      _id: `product-${p.slug}`,
      _type: "product",
      name: p.name,
      slug: { _type: "slug", current: p.slug },
      tagline: p.tagline,
      price: p.price,
      description: p.description,
      image: { _type: "image", asset: { _type: "reference", _ref: asset._id } },
      category: { _type: "reference", _ref: p.categoryId },
      features: p.features,
      featured: p.featured,
      stock: p.stock,
    });
    console.log(`  -> ${p.name}`);
  }

  console.log("Creating hero banner...");
  const heroAsset = await uploadImage("urban-ranger.png");
  await client.createOrReplace({
    _id: "heroBanner-main",
    _type: "heroBanner",
    heading: "Carry Your Ambition",
    subheading:
      "Premium backpacks and side bags engineered for city life, campus days and every everyday adventure — built tough, priced fair, made for Nepal.",
    image: { _type: "image", asset: { _type: "reference", _ref: heroAsset._id } },
    ctaText: "Shop The Collection",
    ctaLink: "#shop",
  });

  console.log("Creating testimonials...");
  for (const t of testimonials) {
    await client.createOrReplace({ ...t, _type: "testimonial" });
    console.log(`  -> ${t.name}`);
  }

  console.log("\nDone. Your Sanity dataset is seeded — run `npm run dev` and visit /studio to review.");
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
