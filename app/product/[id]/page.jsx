import { Suspense } from "react";
import { products } from "@/data/products";
import ProductDetailHero from "@/components/ProductDetailHero";
import ProductBento from "@/components/ProductBento";
import ProductReviews from "@/components/ProductReviews";
import YouMayAlsoLike from "@/components/YouMayAlsoLike";

async function ProductSections({ params }) {
  const { id } = await params;
  const product = products.find((item) => String(item.id) === String(id));

  if (!product) return null;

  return (
    <>
      <ProductBento product={product} />
      <ProductReviews product={product} />
    </>
  );
}

export default function ProductDetailPage({ params }) {
  return (
    <>
      <Suspense
        fallback={
          <div className="max-w-340 mx-auto px-4 sm:px-8 py-16 text-sm text-[#767676]">
            Loading product...
          </div>
        }
      >
        <ProductDetailHero />
      </Suspense>

      <Suspense fallback={null}>
        <ProductSections params={params} />
      </Suspense>

      <Suspense fallback={null}>
        <YouMayAlsoLike />
      </Suspense>
    </>
  );
}