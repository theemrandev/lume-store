"use client";

import { useSyncExternalStore } from "react";
import type { Dispatch, SetStateAction } from "react";
import CartHeader from "@/components/CartHeader";
import CartContent from "@/components/CartContent";
import CompleteTheLook from "@/components/CompleteTheLook";
import { useShop } from "@/context/ShopContext";

const emptySubscribe = () => () => {};

interface CartItem {
  id: number;
  name: string;
  meta: string;
  price: number;
  originalPrice?: number;
  badge?: string;
  qty: number;
  image: string;
  bg: string;
}

interface ShopContextValue {
  cart: CartItem[];
  itemCount: number;
  subtotal: number;
  giftWrap: boolean;
  setGiftWrap: Dispatch<SetStateAction<boolean>>;
  updateQty: (id: number, delta: number, meta?: string) => void;
  removeFromCart: (id: number, meta?: string) => void;
  addToCart: (
    product: Omit<CartItem, "qty">,
    options?: { qty?: number; color?: string; size?: string; meta?: string }
  ) => void;
}

export default function CartPage() {
  const {
    cart,
    itemCount,
    subtotal,
    giftWrap,
    setGiftWrap,
    updateQty,
    removeFromCart,
    addToCart,
  } = useShop() as unknown as ShopContextValue;

  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const handleUpdateQty = (id: number, delta: number, meta?: string) => {
    updateQty(id, delta, meta);
  };

  const handleRemove = (id: number, meta?: string) => {
    removeFromCart(id, meta);
  };

  const handleAddToCart = (product: Omit<CartItem, "qty">) => {
    addToCart(product, { meta: product.meta });
  };

  if (!mounted) {
    return (
      <section className="w-full py-20">
        <div className="max-w-340 mx-auto px-4 sm:px-8 text-sm text-[#767676]">
          Loading your bag...
        </div>
      </section>
    );
  }

  return (
    <>
      <CartHeader itemCount={itemCount} subtotal={subtotal} />
      <CartContent
        items={cart}
        onUpdateQty={handleUpdateQty}
        onRemove={handleRemove}
        giftWrap={giftWrap}
        setGiftWrap={setGiftWrap}
      />
      <CompleteTheLook onAddToCart={handleAddToCart} />
    </>
  );
}