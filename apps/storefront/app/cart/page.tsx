"use client";

import Link from "next/link";
import { useCart } from "@/components/cart-provider";
import { formatPrice } from "@/lib/data";

export default function CartPage() {
  const { items, subtotal, updateQuantity, removeItem, addItem, medusaCartId, syncStatus, syncMessage } = useCart();
  const visibleItems = items;
  const visibleSubtotal = subtotal;
  const shipping = 150;
  const tax = Math.round(visibleSubtotal * 0.05);

  return (
    <main className="container section">
      <h1 className="h1">Your Selection</h1>
      <p className="muted" style={{ fontSize: 18 }}>Carefully curated items awaiting your final touch.</p>
      <div className="grid cart-grid" style={{ alignItems: "start", marginTop: 44 }}>
        <section style={{ display: "grid", gap: 22 }}>
          {visibleItems.map((item) => (
            <article key={item.slug} className="cart-row">
              <div className="product-image" style={{ aspectRatio: "1" }}>
                <img className="image" src={item.image} alt={item.name} />
              </div>
              <div style={{ display: "grid", gap: 18 }}>
                <div style={{ display: "flex", justifyContent: "space-between", gap: 16 }}>
                  <div>
                    <p className="eyebrow">{item.category}</p>
                    <h2 className="h3">{item.name}</h2>
                    <p className="muted">{item.weight}</p>
                  </div>
                  <strong className="price">{formatPrice(item.price * item.quantity)}</strong>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", gap: 12 }}>
                  <div className="card" style={{ display: "flex", alignItems: "center", padding: 3, borderRadius: 999 }}>
                    <button className="icon-button" onClick={() => updateQuantity(item.slug, item.quantity - 1)}>-</button>
                    <strong>{item.quantity}</strong>
                    <button className="icon-button" onClick={() => addItem(item)}>+</button>
                  </div>
                  <button className="button secondary" onClick={() => removeItem(item.slug)}>Remove</button>
                </div>
              </div>
            </article>
          ))}
        </section>
        <aside className="summary-card">
          <h2 className="h3">Order Summary</h2>
          <p className="eyebrow" style={{ marginTop: 14 }}>{syncStatus}</p>
          <p className="muted">{medusaCartId ? syncMessage : "Add a Medusa product to create a backend cart."}</p>
          <div style={{ display: "grid", gap: 14, margin: "24px 0", paddingBottom: 24, borderBottom: "1px solid var(--surface-border)" }}>
            <Row label="Subtotal" value={formatPrice(visibleSubtotal)} />
            <Row label="Standard Shipping" value={formatPrice(shipping)} />
            <Row label="GST Estimate" value={formatPrice(tax)} />
          </div>
          <Row label="Total" value={formatPrice(visibleSubtotal + shipping + tax)} strong />
          <Link className="button primary" style={{ width: "100%", marginTop: 28 }} href="/checkout">Proceed to Checkout</Link>
          <p className="muted" style={{ textAlign: "center" }}>Secure encrypted checkout</p>
        </aside>
      </div>
    </main>
  );
}

function Row({ label, value, strong }: { label: string; value: string; strong?: boolean }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", gap: 18, fontWeight: strong ? 800 : 400, fontSize: strong ? 22 : 16 }}>
      <span>{label}</span><span>{value}</span>
    </div>
  );
}
