"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { products } from "@/data/products";
import { useShop } from "@/context/ShopContext";

const emptySubscribe = () => () => {};
const MAX_LIMIT = 500;

const categoryOrder = [
  "Apparel",
  "Bags",
  "Footwear",
  "Accessories",
  "Audio",
  "Watches",
  "Home",
];

const filterCategories = categoryOrder.map((name) => ({
  name,
  count: products.filter((p) => p.category === name).length,
}));

const availableSizes = Array.from(
  new Set(products.flatMap((p) => p.sizes?.map((s) => s.name) || []))
);

const colorSwatches = Array.from(
  new Map(
    products
      .flatMap((p) => p.colors || [])
      .map((color) => [color.name, color])
  ).values()
);

const ratingOptions = [
  { label: "All ratings", value: 0 },
  { label: "4.5★ & above", value: 4.5 },
  { label: "4★ & above", value: 4 },
  { label: "3★ & above", value: 3 },
];

export default function ShopCatalog({
  activeCategory = "All",
  setActiveCategory,
  sortBy = "Featured",
  viewMode = "grid",
  searchQuery = "",
  onClearSearch,
}) {
  const { addToCart, wishlist, toggleWishlist, getProductRating } = useShop();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedColor, setSelectedColor] = useState("");
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(MAX_LIMIT);
  const [minRating, setMinRating] = useState(0);
  const [inStockOnly, setInStockOnly] = useState(true);
  const [addedId, setAddedId] = useState(null);

  const [openSections, setOpenSections] = useState({
    category: true,
    price: true,
    size: true,
    color: true,
    rating: false,
    material: false,
  });

  const toggleSection = (key) => {
    setOpenSections((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const toggleCategory = (cat) => {
    setSelectedCategories((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    );
  };

  const handleMinPriceChange = (val) => {
    const num = Math.max(0, Math.min(Number(val) || 0, maxPrice - 10));
    setMinPrice(num);
  };

  const handleMaxPriceChange = (val) => {
    const num = Math.min(MAX_LIMIT, Math.max(Number(val) || 0, minPrice + 10));
    setMaxPrice(num);
  };

  const clearAll = () => {
    setSelectedCategories([]);
    setSelectedSize("");
    setSelectedColor("");
    setMinPrice(0);
    setMaxPrice(MAX_LIMIT);
    setMinRating(0);
    if (setActiveCategory) setActiveCategory("All");
    if (onClearSearch && searchQuery) onClearSearch();
  };

  const handleQuickAdd = (product) => {
    const chosenColor =
      selectedColor && product.colors?.some((c) => c.name === selectedColor)
        ? selectedColor
        : product.colors?.[0]?.name || "Standard";

    const chosenSize =
      selectedSize && product.sizes?.some((s) => s.name === selectedSize)
        ? selectedSize
        : product.sizes?.[0]?.name || "Standard";

    addToCart(product, {
      color: chosenColor,
      size: chosenSize,
    });

    setAddedId(product.id);
    setTimeout(() => {
      setAddedId((prev) => (prev === product.id ? null : prev));
    }, 1500);
  };

  const normalizedQuery = searchQuery.trim().toLowerCase();

  // Search + Top Category + Sidebar Filters + Sorting
  const filteredProducts = products
    .filter((product) => {
      const matchesSearch =
        !normalizedQuery ||
        product.name.toLowerCase().includes(normalizedQuery) ||
        product.category.toLowerCase().includes(normalizedQuery) ||
        product.meta?.toLowerCase().includes(normalizedQuery) ||
        product.description?.toLowerCase().includes(normalizedQuery);

      const matchesTopCategory =
        activeCategory === "All" || product.category === activeCategory;

      const matchesSidebarCategory =
        selectedCategories.length === 0 ||
        selectedCategories.includes(product.category);

      const matchesPrice =
        product.price >= minPrice && product.price <= maxPrice;

      const matchesSize =
        !selectedSize ||
        product.sizes?.some((s) => s.name === selectedSize);

      const matchesColor =
        !selectedColor ||
        product.colors?.some((c) => c.name === selectedColor);

      const { average: liveAvg, count: liveCount } = mounted
        ? getProductRating(product.id)
        : { average: 0, count: 0 };

      const matchesRating =
        minRating === 0 || (liveCount > 0 && liveAvg >= minRating);

      const matchesStock = !inStockOnly || product.inStock !== false;

      return (
        matchesSearch &&
        matchesTopCategory &&
        matchesSidebarCategory &&
        matchesPrice &&
        matchesSize &&
        matchesColor &&
        matchesRating &&
        matchesStock
      );
    })
    .sort((a, b) => {
      if (sortBy === "Price: Low to High") return a.price - b.price;
      if (sortBy === "Price: High to Low") return b.price - a.price;
      if (sortBy === "Newest") {
        const aNew = a.badge === "New in" ? 1 : 0;
        const bNew = b.badge === "New in" ? 1 : 0;
        return bNew - aNew || b.id - a.id;
      }
      return a.id - b.id;
    });

  const hasPriceFilter = minPrice > 0 || maxPrice < MAX_LIMIT;
  const hasActiveFilters = Boolean(
    normalizedQuery ||
      activeCategory !== "All" ||
      selectedCategories.length > 0 ||
      hasPriceFilter ||
      selectedSize ||
      selectedColor ||
      minRating > 0
  );

  const minPercent = (minPrice / MAX_LIMIT) * 100;
  const maxPercent = (maxPrice / MAX_LIMIT) * 100;
  const progressPercent = products.length
    ? Math.round((filteredProducts.length / products.length) * 100)
    : 0;

  return (
    <section className="w-full pb-20">
      <div className="max-w-340 mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* LEFT SIDEBAR: FILTERS */}
          <aside className="lg:col-span-3 space-y-6">
            {/* Sidebar Header */}
            <div className="flex items-center justify-between pb-3 border-b border-black/10">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#111111]">
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="4" y1="6" x2="20" y2="6" />
                  <line x1="7" y1="12" x2="17" y2="12" />
                  <line x1="10" y1="18" x2="14" y2="18" />
                </svg>
                <span>Filters</span>
              </div>
              <button
                type="button"
                onClick={clearAll}
                className="text-xs text-[#767676] underline hover:text-[#111111] cursor-pointer"
              >
                Clear all
              </button>
            </div>

            {/* Category Filter */}
            <div className="pb-5 border-b border-black/10">
              <button
                type="button"
                onClick={() => toggleSection("category")}
                className="w-full flex items-center justify-between text-sm font-semibold text-[#111111] mb-3.5 cursor-pointer"
              >
                <span>Category</span>
                <svg
                  className={`transition-transform ${
                    openSections.category ? "rotate-180" : ""
                  }`}
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </button>

              {openSections.category && (
                <div className="space-y-2.5">
                  {filterCategories.map((cat) => {
                    const checked = selectedCategories.includes(cat.name);
                    return (
                      <label
                        key={cat.name}
                        className="flex items-center gap-2.5 text-sm cursor-pointer select-none"
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleCategory(cat.name)}
                          className="sr-only"
                        />
                        <span
                          className={`w-4 h-4 rounded-sm flex items-center justify-center border transition ${
                            checked
                              ? "bg-[#111111] border-[#111111] text-white"
                              : "bg-white border-black/15"
                          }`}
                        >
                          {checked && (
                            <svg
                              width="10"
                              height="10"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="3.2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <polyline points="20 6 9 17 4 12" />
                            </svg>
                          )}
                        </span>
                        <span className="text-[#111111]">{cat.name}</span>
                        <span className="text-xs text-[#767676]">
                          ({cat.count})
                        </span>
                      </label>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Price Filter */}
            <div className="pb-5 border-b border-black/10">
              <button
                type="button"
                onClick={() => toggleSection("price")}
                className="w-full flex items-center justify-between text-sm font-semibold text-[#111111] mb-4 cursor-pointer"
              >
                <span>Price</span>
                <svg
                  className={`transition-transform ${
                    openSections.price ? "rotate-180" : ""
                  }`}
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </button>

              {openSections.price && (
                <div>
                  <div className="relative h-5 flex items-center my-3">
                    <div className="w-full h-1 bg-black/10 rounded-full relative">
                      <div
                        className="absolute top-0 bottom-0 bg-[#111111] rounded-full"
                        style={{
                          left: `${minPercent}%`,
                          right: `${100 - maxPercent}%`,
                        }}
                      />
                    </div>

                    <input
                      type="range"
                      min={0}
                      max={MAX_LIMIT}
                      value={minPrice}
                      onChange={(e) => handleMinPriceChange(e.target.value)}
                      className="absolute w-full h-1 appearance-none bg-transparent pointer-events-none [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-[#111111] [&::-webkit-slider-thumb]:cursor-pointer"
                    />

                    <input
                      type="range"
                      min={0}
                      max={MAX_LIMIT}
                      value={maxPrice}
                      onChange={(e) => handleMaxPriceChange(e.target.value)}
                      className="absolute w-full h-1 appearance-none bg-transparent pointer-events-none [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-[#111111] [&::-webkit-slider-thumb]:cursor-pointer"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2.5 mt-3">
                    <div className="flex items-center bg-white border border-black/10 rounded-xl px-3 py-2 text-xs font-medium text-[#111111] focus-within:border-[#111111]">
                      <span className="text-[#767676] mr-1">$</span>
                      <input
                        type="number"
                        min={0}
                        max={maxPrice - 10}
                        value={minPrice}
                        onChange={(e) => handleMinPriceChange(e.target.value)}
                        className="w-full bg-transparent outline-none"
                      />
                    </div>
                    <div className="flex items-center bg-white border border-black/10 rounded-xl px-3 py-2 text-xs font-medium text-[#111111] focus-within:border-[#111111]">
                      <span className="text-[#767676] mr-1">$</span>
                      <input
                        type="number"
                        min={minPrice + 10}
                        max={MAX_LIMIT}
                        value={maxPrice}
                        onChange={(e) => handleMaxPriceChange(e.target.value)}
                        className="w-full bg-transparent outline-none"
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Size Filter */}
            <div className="pb-5 border-b border-black/10">
              <button
                type="button"
                onClick={() => toggleSection("size")}
                className="w-full flex items-center justify-between text-sm font-semibold text-[#111111] mb-3.5 cursor-pointer"
              >
                <span>Size</span>
                <svg
                  className={`transition-transform ${
                    openSections.size ? "rotate-180" : ""
                  }`}
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </button>

              {openSections.size && (
                <div className="flex flex-wrap gap-1.5">
                  {availableSizes.map((size) => {
                    const active = selectedSize === size;
                    return (
                      <button
                        key={size}
                        type="button"
                        onClick={() => setSelectedSize(active ? "" : size)}
                        className={`px-2.5 h-8 rounded-xl text-[11px] font-medium transition cursor-pointer ${
                          active
                            ? "bg-[#111111] text-white"
                            : "bg-white text-[#111111] border border-black/10 hover:bg-[#F4F2ED]"
                        }`}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Color Filter */}
            <div className="pb-5 border-b border-black/10">
              <button
                type="button"
                onClick={() => toggleSection("color")}
                className="w-full flex items-center justify-between text-sm font-semibold text-[#111111] mb-3.5 cursor-pointer"
              >
                <span>Color</span>
                <svg
                  className={`transition-transform ${
                    openSections.color ? "rotate-180" : ""
                  }`}
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </button>

              {openSections.color && (
                <div className="flex items-center gap-2.5 flex-wrap">
                  {colorSwatches.map((swatch) => {
                    const active = selectedColor === swatch.name;
                    return (
                      <button
                        key={swatch.name}
                        type="button"
                        title={swatch.name}
                        aria-label={`Filter by ${swatch.name}`}
                        onClick={() =>
                          setSelectedColor(active ? "" : swatch.name)
                        }
                        className={`w-6 h-6 rounded-full cursor-pointer transition ${
                          active
                            ? "ring-2 ring-offset-2 ring-[#111111] ring-offset-[#E2DDD2]"
                            : "border border-black/15"
                        }`}
                        style={{ backgroundColor: swatch.hex }}
                      />
                    );
                  })}
                </div>
              )}
            </div>

            {/* Rating Accordion */}
            <div className="pb-5 border-b border-black/10">
              <button
                type="button"
                onClick={() => toggleSection("rating")}
                className="w-full flex items-center justify-between text-sm font-semibold text-[#111111] cursor-pointer"
              >
                <span>Rating</span>
                <svg
                  className={`transition-transform ${
                    openSections.rating ? "rotate-180" : ""
                  }`}
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </button>
              {openSections.rating && (
                <div className="flex flex-wrap gap-1.5 mt-3">
                  {ratingOptions.map((opt) => {
                    const active = minRating === opt.value;
                    return (
                      <button
                        key={opt.label}
                        type="button"
                        onClick={() => setMinRating(opt.value)}
                        className={`px-3 py-1.5 rounded-full text-xs font-medium transition cursor-pointer ${
                          active
                            ? "bg-[#111111] text-white"
                            : "bg-white text-[#111111] border border-black/10 hover:bg-[#F4F2ED]"
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Material Accordion */}
            <div className="pb-5 border-b border-black/10">
              <button
                type="button"
                onClick={() => toggleSection("material")}
                className="w-full flex items-center justify-between text-sm font-semibold text-[#111111] cursor-pointer"
              >
                <span>Material</span>
                <svg
                  className={`transition-transform ${
                    openSections.material ? "rotate-180" : ""
                  }`}
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </button>
              {openSections.material && (
                <p className="text-xs text-[#767676] mt-3">
                  European flax linen, pebbled leather, merino wool, stoneware
                </p>
              )}
            </div>

            {/* In Stock Only Toggle */}
            <div className="flex items-center justify-between pt-1">
              <span className="text-sm font-semibold text-[#111111]">
                In stock only
              </span>
              <button
                type="button"
                role="switch"
                aria-checked={inStockOnly}
                onClick={() => setInStockOnly(!inStockOnly)}
                className={`w-10 h-5 rounded-full p-0.5 transition flex items-center cursor-pointer ${
                  inStockOnly
                    ? "bg-[#111111] justify-end"
                    : "bg-black/20 justify-start"
                }`}
              >
                <span
                  className={`w-4 h-4 rounded-full transition ${
                    inStockOnly ? "bg-[#C8F542]" : "bg-white"
                  }`}
                />
              </button>
            </div>
          </aside>

          {/* RIGHT MAIN AREA */}
          <div className="lg:col-span-9">
            {/* Active Filter Chips */}
            {hasActiveFilters && (
              <div className="flex flex-wrap items-center gap-2 mb-6">
                <span className="text-xs text-[#767676] mr-1">Active:</span>

                {normalizedQuery && (
                  <button
                    type="button"
                    onClick={() => onClearSearch?.()}
                    className="inline-flex items-center gap-1.5 bg-[#111111] text-white rounded-full px-3 py-1 text-xs font-medium hover:bg-black/85 cursor-pointer"
                  >
                    <span>Search: &ldquo;{searchQuery.trim()}&rdquo;</span>
                    <span className="text-white/75">&times;</span>
                  </button>
                )}

                {activeCategory !== "All" && (
                  <button
                    type="button"
                    onClick={() => setActiveCategory && setActiveCategory("All")}
                    className="inline-flex items-center gap-1.5 bg-white border border-black/10 rounded-full px-3 py-1 text-xs font-medium text-[#111111] hover:bg-[#F4F2ED] cursor-pointer"
                  >
                    <span>{activeCategory}</span>
                    <span className="text-[#767676]">&times;</span>
                  </button>
                )}

                {selectedCategories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => toggleCategory(cat)}
                    className="inline-flex items-center gap-1.5 bg-white border border-black/10 rounded-full px-3 py-1 text-xs font-medium text-[#111111] hover:bg-[#F4F2ED] cursor-pointer"
                  >
                    <span>{cat}</span>
                    <span className="text-[#767676]">&times;</span>
                  </button>
                ))}

                {hasPriceFilter && (
                  <button
                    type="button"
                    onClick={() => {
                      setMinPrice(0);
                      setMaxPrice(MAX_LIMIT);
                    }}
                    className="inline-flex items-center gap-1.5 bg-white border border-black/10 rounded-full px-3 py-1 text-xs font-medium text-[#111111] hover:bg-[#F4F2ED] cursor-pointer"
                  >
                    <span>
                      ${minPrice} &ndash; ${maxPrice}
                    </span>
                    <span className="text-[#767676]">&times;</span>
                  </button>
                )}

                {selectedSize && (
                  <button
                    type="button"
                    onClick={() => setSelectedSize("")}
                    className="inline-flex items-center gap-1.5 bg-white border border-black/10 rounded-full px-3 py-1 text-xs font-medium text-[#111111] hover:bg-[#F4F2ED] cursor-pointer"
                  >
                    <span>Size: {selectedSize}</span>
                    <span className="text-[#767676]">&times;</span>
                  </button>
                )}

                {selectedColor && (
                  <button
                    type="button"
                    onClick={() => setSelectedColor("")}
                    className="inline-flex items-center gap-1.5 bg-white border border-black/10 rounded-full px-3 py-1 text-xs font-medium text-[#111111] hover:bg-[#F4F2ED] cursor-pointer"
                  >
                    <span>Color: {selectedColor}</span>
                    <span className="text-[#767676]">&times;</span>
                  </button>
                )}

                {minRating > 0 && (
                  <button
                    type="button"
                    onClick={() => setMinRating(0)}
                    className="inline-flex items-center gap-1.5 bg-white border border-black/10 rounded-full px-3 py-1 text-xs font-medium text-[#111111] hover:bg-[#F4F2ED] cursor-pointer"
                  >
                    <span>{minRating}★ &amp; up</span>
                    <span className="text-[#767676]">&times;</span>
                  </button>
                )}
              </div>
            )}

            {/* Product Grid or List */}
            {filteredProducts.length === 0 ? (
              <div className="bg-white/60 rounded-3xl p-12 text-center">
                <p className="font-serif font-normal text-2xl text-[#111111] mb-2">
                  No products found
                </p>
                <p className="text-xs text-[#767676] mb-5">
                  Try another search term or clear your active filters.
                </p>
                <button
                  type="button"
                  onClick={clearAll}
                  className="bg-[#111111] text-white text-xs font-medium px-5 py-2.5 rounded-full cursor-pointer"
                >
                  Reset filters
                </button>
              </div>
            ) : (
              <div
                className={
                  viewMode === "list"
                    ? "flex flex-col gap-5"
                    : "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-x-5 gap-y-9"
                }
              >
                {filteredProducts.map((product) => {
                  const isWished = mounted && wishlist.includes(product.id);
                  const isAdded = addedId === product.id;
                  const { average: ratingAvg, count: ratingCount } = mounted
                    ? getProductRating(product.id)
                    : { average: 0, count: 0 };

                  return (
                    <div
                      key={product.id}
                      className={`group ${
                        viewMode === "list"
                          ? "flex flex-col sm:flex-row gap-5 bg-white/70 p-4 rounded-3xl items-center"
                          : "flex flex-col"
                      }`}
                    >
                      {/* Image Card */}
                      <div
                        className={`relative rounded-[22px] overflow-hidden shrink-0 ${
                          viewMode === "list"
                            ? "w-full sm:w-48 aspect-square"
                            : "aspect-[4/4.6] mb-3.5"
                        }`}
                        style={{ backgroundColor: product.bg }}
                      >
                        <Link
                          href={`/product/${product.id}`}
                          className="block w-full h-full"
                        >
                          <img
                            src={product.image}
                            alt={product.name}
                            className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                          />
                        </Link>

                        {product.badge && (
                          <span
                            className={`absolute top-3.5 left-3.5 text-[11px] font-semibold px-3 py-1 rounded-full ${
                              product.badgeType === "sale" ||
                              product.badgeType === "red"
                                ? "bg-[#E25555] text-white"
                                : "bg-[#C8F542] text-[#111111]"
                            }`}
                          >
                            {product.badge}
                          </span>
                        )}

                        <button
                          type="button"
                          onClick={() => toggleWishlist(product.id)}
                          aria-label={
                            isWished
                              ? "Remove from wishlist"
                              : "Add to wishlist"
                          }
                          className="absolute top-3.5 right-3.5 w-8 h-8 rounded-full bg-white/90 hover:bg-white flex items-center justify-center shadow-sm transition cursor-pointer"
                        >
                          <svg
                            width="15"
                            height="15"
                            viewBox="0 0 24 24"
                            fill={isWished ? "#111111" : "none"}
                            stroke="#111111"
                            strokeWidth="1.9"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                          </svg>
                        </button>

                        {viewMode === "grid" && (
                          <button
                            type="button"
                            onClick={() => handleQuickAdd(product)}
                            className={`absolute bottom-3.5 left-3.5 bg-[#111111] text-white text-xs font-medium px-3.5 py-2 rounded-full transition cursor-pointer hover:bg-black/85 ${
                              isAdded
                                ? "opacity-100"
                                : "sm:opacity-0 sm:group-hover:opacity-100"
                            }`}
                          >
                            {isAdded ? "✓ Added" : "+ Quick add"}
                          </button>
                        )}
                      </div>

                      {/* Product Info */}
                      <div className="flex-1 w-full">
                        <div className="flex items-start justify-between gap-2">
                          <Link
                            href={`/product/${product.id}`}
                            className="text-sm font-semibold text-[#111111] leading-snug hover:underline"
                          >
                            {product.name}
                          </Link>
                          <span className="text-sm font-semibold text-[#111111] shrink-0">
                            ${product.price}
                          </span>
                        </div>

                        <div className="flex items-center justify-between gap-2 mt-1 text-xs text-[#767676]">
                          <span className="truncate">{product.meta}</span>
                          {ratingCount > 0 ? (
                            <span className="flex items-center gap-1 text-[#111111] shrink-0 whitespace-nowrap">
                              <span>&#9733;</span>
                              <span className="font-medium">
                                {ratingAvg.toFixed(1)}
                              </span>
                              <span className="text-[#767676]">
                                ({ratingCount})
                              </span>
                            </span>
                          ) : (
                            <span className="flex items-center gap-1 text-[#767676] shrink-0 whitespace-nowrap">
                              <span className="text-[#D6D1C7]">&#9733;</span>
                              <span>No reviews</span>
                            </span>
                          )}
                        </div>

                        <div className="flex items-center justify-between mt-3">
                          {product.colors?.length > 0 && (
                            <div className="flex items-center gap-1.5">
                              {product.colors.map((dot, idx) => (
                                <span
                                  key={idx}
                                  title={dot.name}
                                  className="w-2.5 h-2.5 rounded-full border border-black/15"
                                  style={{ backgroundColor: dot.hex }}
                                />
                              ))}
                            </div>
                          )}

                          {viewMode === "list" && (
                            <button
                              type="button"
                              onClick={() => handleQuickAdd(product)}
                              className="bg-[#111111] text-white text-xs font-medium px-4 py-2 rounded-full cursor-pointer hover:bg-black/85 transition"
                            >
                              {isAdded ? "✓ Added" : "+ Quick add"}
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}

                {/* STYLE GUIDE CARD (Grid View Only) */}
                {viewMode === "grid" && (
                  <Link
                    href="/journal"
                    className="group relative aspect-[4/4.6] rounded-[22px] overflow-hidden bg-[#CFC6B8] flex flex-col justify-between p-4 sm:p-5"
                  >
                    <img
                      src="/images/shop-style-guide.jpg"
                      alt="The Linen Edit Style Guide"
                      className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    />

                    <div className="relative z-10 bg-white/95 backdrop-blur-sm rounded-2xl p-4 sm:p-5">
                      <span className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-[#767676] mb-1.5">
                        Style guide
                      </span>
                      <h3 className="font-serif font-normal text-2xl sm:text-[26px] leading-[1.1] text-[#111111]">
                        The Linen Edit:
                        <br />
                        <span className="italic">5 ways to wear it</span>
                      </h3>
                    </div>

                    <div className="relative z-10 inline-flex items-center gap-3 self-start bg-[#C8F542] text-[#111111] text-xs font-semibold pl-4 pr-1.5 py-1.5 rounded-full">
                      <span>Read the story</span>
                      <span className="w-7 h-7 rounded-full bg-[#111111] text-[#C8F542] flex items-center justify-center">
                        <svg
                          width="13"
                          height="13"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <line x1="7" y1="17" x2="17" y2="7" />
                          <polyline points="7 7 17 7 17 17" />
                        </svg>
                      </span>
                    </div>
                  </Link>
                )}
              </div>
            )}

            {/* BOTTOM: SHOWING COUNT */}
            <div className="mt-14 flex flex-col items-center">
              <p className="text-xs text-[#767676] mb-3">
                Showing {filteredProducts.length} of {products.length} products
              </p>

              <div className="w-48 h-1 bg-black/10 rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#111111] rounded-full transition-all duration-300"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}