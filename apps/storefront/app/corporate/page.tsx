import { ProductCard } from "@/components/product-card";
import { products } from "@/lib/data";

export default function CorporatePage() {
  return (
    <main>
      <section className="hero" style={{ minHeight: 640 }}>
        <div className="hero-media">
          <img className="image" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA952BEsjMSvc46vWmAnd4JkG6f8inucepFc7RE0JNCU4pUzuWN4ij4MH-nBMGjdexrRm7wxBTsy9H-fDZ9Xso8KSl3MKy6O_HwZ8r1sXRMc0Dam6CmSKI1iXUsKSA06G1HMPgA9pb-q2A6N1HtwhyN8EJIkWLf9k7RlLgydYJSV9gcrV-TX5NiRCo9oXup2DXowTiuv61AIKQewkGpDhYDs9eX3cNr8UrdLiTdMzLhG517zEbjMzf5MifGYE2eIK3cR6UcFhS6edXD" alt="Corporate gift boxes" />
        </div>
        <div className="container" style={{ position: "relative", color: "white", textAlign: "center" }}>
          <p className="eyebrow" style={{ color: "var(--gold-soft)" }}>Distinguished Partnerships</p>
          <h1 className="h1">The Art of Corporate Gratitude</h1>
          <p style={{ maxWidth: 720, margin: "22px auto", lineHeight: 1.7 }}>Elevate professional relationships with bespoke hampers that reflect your brand's commitment to excellence and heritage craftsmanship.</p>
          <a className="button secondary" href="#enquiry">Download Catalogue</a>
        </div>
      </section>
      <section id="enquiry" className="container section grid corporate-grid">
        <div>
          <p className="eyebrow">Bespoke Identity</p>
          <h2 className="h2">A gifting program built around your brand</h2>
          <div className="grid" style={{ gridTemplateColumns: "1fr 1fr", marginTop: 30 }}>
            {["Logo Personalization", "Custom Notes", "Curated Selections", "White Glove Delivery"].map((service) => (
              <div className="card" style={{ padding: 24 }} key={service}>
                <h3 className="h3" style={{ fontSize: 22 }}>{service}</h3>
                <p className="muted">Premium detail, controlled fulfillment, and a polished recipient experience.</p>
              </div>
            ))}
          </div>
        </div>
        <form className="summary-card" style={{ display: "grid", gap: 18 }}>
          <h2 className="h2" style={{ fontSize: 38 }}>Bulk Order Enquiry</h2>
          <Field label="Full Name" placeholder="Your name" />
          <Field label="Corporate Email" placeholder="name@company.com" />
          <Field label="Company Name" placeholder="Company" />
          <Field label="Approx. Quantity" placeholder="100 hampers" />
          <label className="field"><span>Requirements</span><textarea className="form-control" rows={4} placeholder="Tell us about branding, delivery, and occasion." /></label>
          <button className="button primary" type="button">Submit Request</button>
        </form>
      </section>
      <section className="band section">
        <div className="container">
          <p className="eyebrow">Signature Collections</p>
          <h2 className="h2">Corporate Hampers</h2>
          <div className="grid product-grid" style={{ marginTop: 34 }}>
            {products.filter((product) => ["Gift Hampers", "Corporate Gifting", "Heritage Spices"].includes(product.category)).map((product) => <ProductCard key={product.slug} product={product} />)}
          </div>
        </div>
      </section>
    </main>
  );
}

function Field({ label, placeholder }: { label: string; placeholder: string }) {
  return <label className="field"><span>{label}</span><input className="form-control" placeholder={placeholder} /></label>;
}
