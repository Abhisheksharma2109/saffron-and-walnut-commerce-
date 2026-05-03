import Link from "next/link";

export function Footer() {
  return (
    <footer className="footer">
      <div className="container grid footer-grid">
        <div>
          <div className="brand">Saffron & Walnut</div>
          <p className="muted">Artisanal harvests curated for the modern connoisseur. Handcrafted traditions, delivered globally.</p>
        </div>
        <div>
          <strong>The Brand</strong>
          <Link href="/heritage">Our Story</Link>
          <Link href="/heritage">Sustainability</Link>
          <Link href="/corporate">Corporate Gifting</Link>
        </div>
        <div>
          <strong>Assistance</strong>
          <Link href="/checkout">Track Order</Link>
          <Link href="/corporate">Contact Us</Link>
          <Link href="/privacy">Privacy Policy</Link>
        </div>
        <div>
          <strong>The Newsletter</strong>
          <p className="muted">Join the circle of epicureans for seasonal releases and heritage stories.</p>
          <form style={{ display: "flex", gap: 8 }}>
            <input className="form-control" aria-label="Email address" placeholder="Your email address" type="email" />
            <button className="button secondary" type="submit">Join</button>
          </form>
        </div>
      </div>
      <div className="container" style={{ borderTop: "1px solid var(--surface-border)", marginTop: 56, padding: "24px 0", textAlign: "center", color: "rgba(61,43,31,0.45)", fontSize: 12 }}>
        (c) 2026 Saffron & Walnut. Handcrafted Traditions.
      </div>
    </footer>
  );
}
