"use client";

import { useState } from "react";
import { useCart } from "@/components/cart-provider";
import type { Product } from "@/lib/data";

export function ProductActions({ product }: { product: Product }) {
  const [quantity, setQuantity] = useState(1);
  const { addItem } = useCart();

  return (
    <div style={{ display: "grid", gap: 16, marginTop: 28 }}>
      <div>
        <p className="eyebrow">Select Net Weight</p>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          {[product.weight, "500g", "1kg"].map((weight, index) => (
            <button key={weight} className={`button ${index === 0 ? "primary" : "secondary"}`}>{weight}</button>
          ))}
        </div>
      </div>
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
        <div className="card" style={{ display: "flex", alignItems: "center", padding: 4, borderRadius: 999 }}>
          <button className="icon-button" onClick={() => setQuantity((value) => Math.max(1, value - 1))}>-</button>
          <strong style={{ padding: "0 18px" }}>{quantity}</strong>
          <button className="icon-button" onClick={() => setQuantity((value) => value + 1)}>+</button>
        </div>
        <button className="button secondary" style={{ flex: 1 }} onClick={() => Array.from({ length: quantity }).forEach(() => addItem(product))}>Add to Cart</button>
      </div>
      <button className="button primary" onClick={() => Array.from({ length: quantity }).forEach(() => addItem(product))}>Buy Now</button>
    </div>
  );
}
