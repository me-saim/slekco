import { CategorySection } from "@/components/home/CategorySection";
import { FeaturedBrands } from "@/components/home/FeaturedBrands";
import { FeaturedProducts } from "@/components/home/FeaturedProducts";
import { Hero } from "@/components/home/Hero";
import { Newsletter } from "@/components/home/Newsletter";
import { PromoBanner } from "@/components/home/PromoBanner";
import { WhyChoose } from "@/components/home/WhyChoose";
import { DatabaseSetup } from "@/components/layout/DatabaseSetup";
import { isDatabaseConfigured } from "@/lib/db";
import { getBrands, getCategories, getFeaturedProducts } from "@/lib/queries";

export const revalidate = 60;

export default async function HomePage() {
  if (!isDatabaseConfigured()) {
    return <DatabaseSetup />;
  }

  const [categories, products, brands] = await Promise.all([
    getCategories(),
    getFeaturedProducts(8),
    getBrands(),
  ]);

  return (
    <>
      <Hero />
      <CategorySection categories={categories} />
      <FeaturedProducts products={products} />
      <FeaturedBrands brands={brands} />
      <PromoBanner />
      <WhyChoose />
      <Newsletter />
    </>
  );
}
