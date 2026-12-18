"use client";

import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import ShopHeader from "@/components/ShopHeader";
import ShopCatalog from "@/components/ShopCatalog";

const ALLOWED_CATEGORIES = [
  "All",
  "Apparel",
  "Bags",
  "Footwear",
  "Accessories",
  "Audio",
  "Watches",
  "Home",
];

const ALLOWED_SORTS = [
  "Featured",
  "Newest",
  "Price: Low to High",
  "Price: High to Low",
];

function ShopPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const searchQuery = searchParams.get("search") || "";
  const rawCategory = searchParams.get("category") || "All";
  const activeCategory = ALLOWED_CATEGORIES.includes(rawCategory)
    ? rawCategory
    : "All";
  const rawSort = searchParams.get("sort") || "Featured";
  const sortBy = ALLOWED_SORTS.includes(rawSort) ? rawSort : "Featured";

  const [viewMode, setViewMode] = useState("grid");

  const updateParams = (updates: {
    category?: string;
    sort?: string;
    search?: string;
  }) => {
    const params = new URLSearchParams(searchParams.toString());

    if (updates.category !== undefined) {
      if (!updates.category || updates.category === "All") {
        params.delete("category");
      } else {
        params.set("category", updates.category);
      }
    }

    if (updates.sort !== undefined) {
      if (!updates.sort || updates.sort === "Featured") {
        params.delete("sort");
      } else {
        params.set("sort", updates.sort);
      }
    }

    if (updates.search !== undefined) {
      if (!updates.search.trim()) {
        params.delete("search");
      } else {
        params.set("search", updates.search.trim());
      }
    }

    const qs = params.toString();
    router.replace(qs ? `/shop?${qs}` : "/shop", { scroll: false });
  };

  return (
    <>
      <ShopHeader
        activeCategory={activeCategory}
        setActiveCategory={(cat: string) => updateParams({ category: cat })}
        sortBy={sortBy}
        setSortBy={(option: string) => updateParams({ sort: option })}
        viewMode={viewMode}
        setViewMode={setViewMode}
      />
      <ShopCatalog
        activeCategory={activeCategory}
        setActiveCategory={(cat: string) => updateParams({ category: cat })}
        sortBy={sortBy}
        viewMode={viewMode}
        searchQuery={searchQuery}
        onClearSearch={() => updateParams({ search: "" })}
      />
    </>
  );
}

export default function ShopPage() {
  return (
    <Suspense
      fallback={
        <section className="w-full py-20">
          <div className="max-w-340 mx-auto px-4 sm:px-8 text-sm text-[#767676]">
            Loading shop...
          </div>
        </section>
      }
    >
      <ShopPageContent />
    </Suspense>
  );
}