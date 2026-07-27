// SERVER COMPONENT — params is a Promise in Next.js 15+, must be awaited
import { getAllProductParams } from "@/data/products";
import { ProductItemClient } from "./ProductItemClient";

export function generateStaticParams() {
  return getAllProductParams();
}

export default async function ProductItemPage({
  params,
}: {
  params: Promise<{ category: string; product: string }>;
}) {
  const { category, product } = await params;
  return <ProductItemClient categoryId={category} productSlug={product} />;
}
