"use client";

import Link from "next/link";
import { useCart } from "@/components/cart-provider";
import { formatPrice, type Product } from "@/lib/data";

export function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();

  return (
    <article className="product-card">
      <Link className="product-image" href={`/product/${product.slug}`}>
        <img className="image" src={product.image} alt={product.name} />
        {product.badge ? <span className="badge">{product.badge}</span> : null}
      </Link>
      <div>
        <p className="eyebrow" style={{ margin: "0 0 8px" }}>{product.category}</p>
        <h3 className="h3" style={{ fontSize: 22 }}>{product.name}</h3>
        <p className="muted" style={{ margin: "8px 0" }}>{product.description}</p>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
          <span className="price">{formatPrice(product.price)}</span>
          <button className="button secondary" onClick={() => addItem(product)}>Add</button>
        </div>
      </div>
    </article>
  );
}
