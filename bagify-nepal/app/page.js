import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import ProductGrid from "../components/ProductGrid";
import Testimonials from "../components/Testimonials";
import WhyBagify from "../components/WhyBagify";
import Footer from "../components/Footer";
import WhatsAppButton from "../components/WhatsAppButton";
import { client } from "../sanity/lib/client";
import {
  PRODUCTS_QUERY,
  CATEGORIES_QUERY,
  HERO_BANNER_QUERY,
  TESTIMONIALS_QUERY,
} from "../sanity/lib/queries";
import { products as staticProducts } from "../data/products";

export const revalidate = 60;

async function getSiteData() {
  try {
    const [products, categories, banner, testimonials] = await Promise.all([
      client.fetch(PRODUCTS_QUERY),
      client.fetch(CATEGORIES_QUERY),
      client.fetch(HERO_BANNER_QUERY),
      client.fetch(TESTIMONIALS_QUERY),
    ]);

    if (products.length > 0) {
      return { products, categories, banner, testimonials };
    }
  } catch (err) {
    console.warn("Sanity fetch failed, falling back to static data:", err.message);
  }

  // Fallback so the site still renders before Sanity is configured/seeded.
  const categories = [...new Set(staticProducts.map((p) => p.category))].map(
    (title) => ({ _id: title, title })
  );
  const products = staticProducts.map((p) => ({
    _id: p.id,
    name: p.name,
    tagline: p.tagline,
    price: p.price,
    description: p.description,
    image: p.image,
    features: p.features,
    category: p.category,
    featured: false,
    stock: 25,
  }));

  return { products, categories, banner: null, testimonials: [] };
}

export default async function Home() {
  const { products, categories, banner, testimonials } = await getSiteData();

  return (
    <main>
      <Navbar />
      <Hero banner={banner} productCount={products.length} />
      <ProductGrid products={products} categories={categories} />
      <WhyBagify />
      <Testimonials testimonials={testimonials} />
      <Footer />
      <WhatsAppButton />
    </main>
  );
}
