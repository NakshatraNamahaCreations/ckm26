// SERVER COMPONENT — params is a Promise in Next.js 15+, must be awaited
import { PRODUCT_CATEGORIES } from "@/data/products";
import { ProductCategoryClient } from "./ProductCategoryClient";

export function generateStaticParams() {
  return PRODUCT_CATEGORIES.map((p) => ({ category: p.id }));
}

export default async function ProductCategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  return <ProductCategoryClient category={category} />;
}
