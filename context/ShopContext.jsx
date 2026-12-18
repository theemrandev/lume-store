"use client";

import { createContext, useContext, useEffect, useState } from "react";

const ShopContext = createContext(null);

const defaultCart = [
  {
    id: 1,
    name: "Mara Leather Tote",
    meta: "Color: Caramel · Size: Standard",
    price: 189,
    originalPrice: 236,
    badge: "Sale -20%",
    qty: 1,
    image: "/images/product-tote.jpg",
    bg: "#DFC8B0",
  },
];

function clampStar(value) {
  return Math.min(5, Math.max(1, Math.round(Number(value) || 1)));
}

export function ShopProvider({ children }) {
  const [cart, setCart] = useState(defaultCart);
  const [wishlist, setWishlist] = useState([]);
  const [reviewsByProduct, setReviewsByProduct] = useState({});
  const [promoCode, setPromoCode] = useState("LUME15");
  const [giftWrap, setGiftWrap] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  // Load saved state from localStorage
  useEffect(() => {
    const timer = setTimeout(() => {
      try {
        const savedCart = localStorage.getItem("lume_cart");
        const savedWish = localStorage.getItem("lume_wishlist");
        const savedReviews = localStorage.getItem("lume_reviews");

        if (savedCart) {
          const parsedCart = JSON.parse(savedCart);
          if (Array.isArray(parsedCart)) setCart(parsedCart);
        }
        if (savedWish) {
          const parsedWish = JSON.parse(savedWish);
          if (Array.isArray(parsedWish)) setWishlist(parsedWish);
        }
        if (savedReviews) {
          const parsedReviews = JSON.parse(savedReviews);
          if (
            parsedReviews &&
            typeof parsedReviews === "object" &&
            !Array.isArray(parsedReviews)
          ) {
            setReviewsByProduct(parsedReviews);
          }
        }
      } catch {
        // ignore storage errors
      }
      setHydrated(true);
    }, 0);

    return () => clearTimeout(timer);
  }, []);

  // Save changes to localStorage
  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem("lume_cart", JSON.stringify(cart));
      localStorage.setItem("lume_wishlist", JSON.stringify(wishlist));
      localStorage.setItem("lume_reviews", JSON.stringify(reviewsByProduct));
    } catch {
      // ignore storage errors
    }
  }, [cart, wishlist, reviewsByProduct, hydrated]);

  const addToCart = (product, options = {}) => {
    const qtyToAdd = options.qty || 1;
    const color = options.color || product.colors?.[0]?.name || "Standard";
    const size = options.size || product.sizes?.[0]?.name || "Standard";
    const meta = options.meta || `Color: ${color} · Size: ${size}`;

    setCart((prev) => {
      const existing = prev.find(
        (item) => item.id === product.id && item.meta === meta
      );
      if (existing) {
        return prev.map((item) =>
          item.id === product.id && item.meta === meta
            ? { ...item, qty: item.qty + qtyToAdd }
            : item
        );
      }
      return [
        ...prev,
        {
          id: product.id,
          name: product.name,
          meta,
          price: product.price,
          originalPrice: product.originalPrice,
          badge: product.badge,
          qty: qtyToAdd,
          image: product.image,
          bg: product.bg,
        },
      ];
    });
  };

  const updateQty = (id, delta, meta) => {
    setCart((prev) =>
      prev
        .map((item) => {
          const match = meta
            ? item.id === id && item.meta === meta
            : item.id === id;
          return match ? { ...item, qty: item.qty + delta } : item;
        })
        .filter((item) => item.qty > 0)
    );
  };

  const removeFromCart = (id, meta) => {
    setCart((prev) =>
      prev.filter((item) =>
        meta ? !(item.id === id && item.meta === meta) : item.id !== id
      )
    );
  };

  const clearCart = () => setCart([]);

  const toggleWishlist = (id) => {
    setWishlist((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const addReview = (productId, reviewData) => {
    if (productId == null) return null;
    const key = String(productId);
    const newReview = {
      ...reviewData,
      id: reviewData.id || `user-${Date.now()}`,
      rating: clampStar(reviewData.rating),
      timeAgo: reviewData.timeAgo || "Just now",
      photos: Array.isArray(reviewData.photos) ? reviewData.photos : [],
      isUserReview: true,
    };

    setReviewsByProduct((prev) => ({
      ...prev,
      [key]: [newReview, ...(Array.isArray(prev[key]) ? prev[key] : [])],
    }));

    return newReview;
  };

  const removeReview = (productId, reviewId) => {
    if (productId == null) return;
    const key = String(productId);
    setReviewsByProduct((prev) => {
      const current = Array.isArray(prev[key]) ? prev[key] : [];
      return {
        ...prev,
        [key]: current.filter((item) => item.id !== reviewId),
      };
    });
  };

  const getProductReviews = (productId) => {
    if (productId == null) return [];
    const list = reviewsByProduct[String(productId)];
    return Array.isArray(list) ? list : [];
  };

  const getProductRating = (productId) => {
    const list = getProductReviews(productId);
    const starCounts = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };

    if (list.length === 0) {
      return { average: 0, count: 0, starCounts };
    }

    let sum = 0;
    list.forEach((review) => {
      const star = clampStar(review.rating);
      starCounts[star] += 1;
      sum += star;
    });

    return {
      average: Number((sum / list.length).toFixed(1)),
      count: list.length,
      starCounts,
    };
  };

  const itemCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const shipping = subtotal >= 150 || subtotal === 0 ? 0 : 12;
  const estimatedTax = subtotal * 0.08;
  const discount = promoCode === "LUME15" ? subtotal * 0.15 : 0;
  const giftWrapFee = giftWrap && cart.length > 0 ? 6 : 0;
  const total = Math.max(
    0,
    subtotal + shipping + estimatedTax - discount + giftWrapFee
  );

  return (
    <ShopContext.Provider
      value={{
        cart,
        wishlist,
        reviewsByProduct,
        hydrated,
        promoCode,
        setPromoCode,
        giftWrap,
        setGiftWrap,
        addToCart,
        updateQty,
        removeFromCart,
        clearCart,
        toggleWishlist,
        addReview,
        removeReview,
        getProductReviews,
        getProductRating,
        itemCount,
        subtotal,
        shipping,
        estimatedTax,
        discount,
        giftWrapFee,
        total,
      }}
    >
      {children}
    </ShopContext.Provider>
  );
}

export function useShop() {
  const ctx = useContext(ShopContext);
  if (!ctx) throw new Error("useShop must be used inside ShopProvider");
  return ctx;
}