"use client";

import { useState } from "react";
import { useCart } from "@/components/cart-provider";
import { createCheckoutSession } from "@/lib/commerce";
import { formatPrice } from "@/lib/data";

export default function CheckoutPage() {
  const { items, subtotal, medusaCartId, syncStatus, syncMessage } = useCart();
  const [paymentMessage, setPaymentMessage] = useState("Razorpay starts after Medusa order creation.");
  const tax = Math.round(subtotal * 0.05);

  function startPayment() {
    if (!medusaCartId) {
      setPaymentMessage("Create a Medusa cart from the cart page first.");
      return;
    }

    setPaymentMessage("Opening Razorpay session...");
    void createCheckoutSession(medusaCartId)
      .then(() => setPaymentMessage("Razorpay session initialized. Provider config still needs live keys."))
      .catch((error) => setPaymentMessage(error instanceof Error ? error.message : "Payment session failed"));
  }

  return (
    <main className="container section">
      <div className="checkout-steps">
        <div className="step active"><span>1</span><strong className="eyebrow">Shipping</strong></div>
        <div className="step"><span>2</span><strong className="eyebrow">Method</strong></div>
        <div className="step"><span>3</span><strong className="eyebrow">Payment</strong></div>
      </div>
      <div className="grid checkout-grid" style={{ alignItems: "start" }}>
        <section>
          <h1 className="h2">Shipping Information</h1>
          <form style={{ display: "grid", gap: 26, marginTop: 38 }}>
            <div className="grid" style={{ gridTemplateColumns: "1fr 1fr" }}>
              <Field label="First Name" placeholder="Enter first name" />
              <Field label="Last Name" placeholder="Enter last name" />
            </div>
            <Field label="Street Address" placeholder="House number and street name" />
            <div className="grid" style={{ gridTemplateColumns: "1fr 1fr 1fr" }}>
              <Field label="City" placeholder="Mumbai" />
              <Field label="State / Region" placeholder="Maharashtra" />
              <Field label="Postal Code" placeholder="400001" />
            </div>
            <div className="grid" style={{ gridTemplateColumns: "1fr 1fr" }}>
              <Field label="Country" placeholder="India" />
              <Field label="Phone Number" placeholder="+91 98765 43210" />
            </div>
            <button className="button primary" type="button" style={{ justifySelf: "start" }} onClick={startPayment}>
              Continue to Payment
            </button>
            <p className="muted">{paymentMessage}</p>
          </form>
        </section>
        <aside className="summary-card">
          <h2 className="h3">Order Summary</h2>
          <p className="eyebrow" style={{ marginTop: 14 }}>{syncStatus}</p>
          <p className="muted">{medusaCartId ? syncMessage : "Medusa cart not created yet."}</p>
          {items.map((product) => (
            <div key={product.slug} style={{ display: "grid", gridTemplateColumns: "88px 1fr", gap: 18, marginTop: 24 }}>
              <div className="product-image" style={{ aspectRatio: "1" }}><img className="image" src={product.image} alt={product.name} /></div>
              <div><strong>{product.name}</strong><p className="muted">{product.weight} x {product.quantity}</p><strong>{formatPrice(product.price * product.quantity)}</strong></div>
            </div>
          ))}
          <div style={{ borderTop: "1px solid var(--surface-border)", marginTop: 28, paddingTop: 22, display: "grid", gap: 12 }}>
            <Row label="Subtotal" value={formatPrice(subtotal)} />
            <Row label="Shipping" value="Calculated next" />
            <Row label="GST (5%)" value={formatPrice(tax)} />
            <Row label="Total" value={formatPrice(subtotal + tax)} strong />
          </div>
          <div style={{ display: "flex", gap: 12, marginTop: 24 }}>
            <input className="form-control" placeholder="Promo Code" />
            <button className="button secondary">Apply</button>
          </div>
        </aside>
      </div>
    </main>
  );
}

function Field({ label, placeholder }: { label: string; placeholder: string }) {
  return <label className="field"><span>{label}</span><input className="form-control" placeholder={placeholder} /></label>;
}

function Row({ label, value, strong }: { label: string; value: string; strong?: boolean }) {
  return <div style={{ display: "flex", justifyContent: "space-between", fontWeight: strong ? 800 : 400 }}><span>{label}</span><span>{value}</span></div>;
}
