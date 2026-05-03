"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import {
  addMedusaLineItem,
  createMedusaCart,
  getMedusaProducts,
  getMedusaRegions,
  removeMedusaLineItem,
  retrieveMedusaCart,
  updateMedusaLineItem
} from "@/lib/commerce";
import { products, type Product } from "@/lib/data";

type CartItem = Product & { quantity: number };
type CartSyncStatus = "idle" | "syncing" | "synced" | "error";

type CartContextValue = {
  items: CartItem[];
  count: number;
  subtotal: number;
  medusaCartId: string | null;
  syncStatus: CartSyncStatus;
  syncMessage: string;
  addItem: (product: Product) => void;
  updateQuantity: (slug: string, quantity: number) => void;
  removeItem: (slug: string) => void;
};

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([
    { ...products[1], quantity: 1 },
    { ...products[2], quantity: 1 }
  ]);
  const [medusaCartId, setMedusaCartId] = useState<string | null>(null);
  const [lineItems, setLineItems] = useState<Record<string, string>>({});
  const [syncStatus, setSyncStatus] = useState<CartSyncStatus>("idle");
  const [syncMessage, setSyncMessage] = useState("Local cart ready");

  useEffect(() => {
    const savedCartId = window.localStorage.getItem("sw_medusa_cart_id");
    const savedLineItems = window.localStorage.getItem("sw_medusa_line_items");
    if (savedCartId) {
      setMedusaCartId(savedCartId);
      setSyncStatus("synced");
      setSyncMessage(`Medusa cart ${savedCartId}`);
      void retrieveMedusaCart(savedCartId).catch(() => {
        window.localStorage.removeItem("sw_medusa_cart_id");
        window.localStorage.removeItem("sw_medusa_line_items");
        setMedusaCartId(null);
        setLineItems({});
        setSyncStatus("idle");
        setSyncMessage("Local cart ready");
      });
    }
    if (savedLineItems) {
      setLineItems(JSON.parse(savedLineItems));
    }

    void hydrateInitialMedusaCart(Boolean(savedCartId));
  }, []);

  async function hydrateInitialMedusaCart(hasSavedCart: boolean) {
    try {
      const data = await getMedusaProducts();
      const variantBySlug = new Map<string, string>();
      for (const product of data.products ?? []) {
        const variantId = product.variants?.[0]?.id;
        if (product.handle && variantId) {
          variantBySlug.set(product.handle, variantId);
        }
      }

      const hydratedItems = items.map((item) => ({
        ...item,
        medusaVariantId: item.medusaVariantId ?? variantBySlug.get(item.slug)
      }));
      setItems(hydratedItems);

      if (hasSavedCart || hydratedItems.every((item) => !item.medusaVariantId)) {
        return;
      }

      setSyncStatus("syncing");
      setSyncMessage("Syncing starter cart with Medusa");
      const regionData = await getMedusaRegions();
      const regionId = regionData.regions?.[0]?.id ?? "reg_saffron_india";
      const cartData = await createMedusaCart(regionId);
      const cartId = cartData.cart?.id;
      if (!cartId) {
        throw new Error("Medusa did not return a cart id");
      }

      rememberCart(cartId);
      const nextLineItems: Record<string, string> = {};
      for (const item of hydratedItems) {
        if (!item.medusaVariantId) {
          continue;
        }
        const lineData = await addMedusaLineItem(cartId, item.medusaVariantId, item.quantity);
        const cartItems = lineData.cart?.items ?? lineData.cart?.line_items ?? [];
        const medusaLine = cartItems.find((line: { variant_id?: string }) => line.variant_id === item.medusaVariantId);
        if (medusaLine?.id) {
          nextLineItems[item.slug] = medusaLine.id;
        }
      }
      rememberLineItems(nextLineItems);
      setSyncStatus("synced");
      setSyncMessage(`Medusa cart ${cartId}`);
    } catch (error) {
      setSyncStatus("error");
      setSyncMessage(error instanceof Error ? error.message : "Medusa sync failed");
    }
  }

  function rememberCart(cartId: string) {
    setMedusaCartId(cartId);
    window.localStorage.setItem("sw_medusa_cart_id", cartId);
  }

  function rememberLineItems(nextLineItems: Record<string, string>) {
    setLineItems(nextLineItems);
    window.localStorage.setItem("sw_medusa_line_items", JSON.stringify(nextLineItems));
  }

  async function getOrCreateCart() {
    if (medusaCartId) {
      return medusaCartId;
    }

    const regionData = await getMedusaRegions();
    const regionId = regionData.regions?.[0]?.id ?? "reg_saffron_india";
    const data = await createMedusaCart(regionId);
    const cartId = data.cart?.id;
    if (!cartId) {
      throw new Error("Medusa did not return a cart id");
    }
    rememberCart(cartId);
    return cartId;
  }

  async function syncAddItem(product: Product, quantity: number) {
    if (!product.medusaVariantId) {
      return;
    }

    setSyncStatus("syncing");
    setSyncMessage("Syncing with Medusa");

    try {
      const cartId = await getOrCreateCart();
      const data = await addMedusaLineItem(cartId, product.medusaVariantId, quantity);
      const cartItems = data.cart?.items ?? data.cart?.line_items ?? [];
      const medusaLine = cartItems.find((item: { variant_id?: string }) => item.variant_id === product.medusaVariantId);
      if (medusaLine?.id) {
        rememberLineItems({ ...lineItems, [product.slug]: medusaLine.id });
      }
      setSyncStatus("synced");
      setSyncMessage(`Medusa cart ${cartId}`);
    } catch (error) {
      setSyncStatus("error");
      setSyncMessage(error instanceof Error ? error.message : "Medusa sync failed");
    }
  }

  const value = useMemo<CartContextValue>(() => {
    const count = items.reduce((total, item) => total + item.quantity, 0);
    const subtotal = items.reduce((total, item) => total + item.price * item.quantity, 0);

    return {
      items,
      count,
      subtotal,
      medusaCartId,
      syncStatus,
      syncMessage,
      addItem(product) {
        void syncAddItem(product, 1);
        setItems((current) => {
          const existing = current.find((item) => item.slug === product.slug);
          if (existing) {
            return current.map((item) => item.slug === product.slug ? { ...item, quantity: item.quantity + 1 } : item);
          }
          return [...current, { ...product, quantity: 1 }];
        });
      },
      updateQuantity(slug, quantity) {
        const safeQuantity = Math.max(1, quantity);
        const lineItemId = lineItems[slug];
        if (medusaCartId && lineItemId) {
          setSyncStatus("syncing");
          void updateMedusaLineItem(medusaCartId, lineItemId, safeQuantity)
            .then(() => {
              setSyncStatus("synced");
              setSyncMessage(`Medusa cart ${medusaCartId}`);
            })
            .catch((error) => {
              setSyncStatus("error");
              setSyncMessage(error instanceof Error ? error.message : "Medusa sync failed");
            });
        }
        setItems((current) =>
          current
            .map((item) => item.slug === slug ? { ...item, quantity: safeQuantity } : item)
            .filter((item) => item.quantity > 0)
        );
      },
      removeItem(slug) {
        const lineItemId = lineItems[slug];
        if (medusaCartId && lineItemId) {
          setSyncStatus("syncing");
          void removeMedusaLineItem(medusaCartId, lineItemId)
            .then(() => {
              const nextLineItems = { ...lineItems };
              delete nextLineItems[slug];
              rememberLineItems(nextLineItems);
              setSyncStatus("synced");
              setSyncMessage(`Medusa cart ${medusaCartId}`);
            })
            .catch((error) => {
              setSyncStatus("error");
              setSyncMessage(error instanceof Error ? error.message : "Medusa sync failed");
            });
        }
        setItems((current) => current.filter((item) => item.slug !== slug));
      }
    };
  }, [items, lineItems, medusaCartId, syncMessage, syncStatus]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const value = useContext(CartContext);
  if (!value) {
    throw new Error("useCart must be used inside CartProvider");
  }
  return value;
}
