import Link from "next/link";
import { ProductCard } from "@/components/product-card";
import { categories, products } from "@/lib/data";
import { getStoreProducts } from "@/lib/medusa-products";

const heroImage = "https://lh3.googleusercontent.com/aida-public/AB6AXuCy21YEjZcN_IA-snlfV8g_PTkQx95IBpKrt9HEROg-olCc2NCnlc9Dsf1Jt9xejJHbX91Hu6c-PN1fu9fUTKNO2lRxeTYjEJnj6wKXGqNq0II_dYVgVXJ7EQdDL0ZTha0N_t0gkn0DWaF46WgN757ZHaxQ_-L5lRjli80H40j_geNgbN-vz-3J7w94M8aBPrOzTOL3XG3bPJ7IeYkTUoEFuwKdXJoAqF3vjvuCNPFiDHTJaQxxTJvCSQcaAuwFvPVhGVaJr4BFaLGu";

export default async function HomePage() {
  const storeProducts = await getStoreProducts();
  return (
    <main>
      <section className="hero">
        <div className="hero-media">
          <img className="image" src={heroImage} alt="Saffron and walnuts on an artisan tray" />
        </div>
        <div className="container">
          <div className="hero-panel">
            <p className="eyebrow">Handcrafted Heritage</p>
            <h1 className="h1">The Art of Artisanal Giving</h1>
            <p className="muted" style={{ fontSize: 18 }}>
              Curated selections of the world's finest harvests, packaged in bespoke walnut wood and handmade paper for those who appreciate the poetry of flavor.
            </p>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 28 }}>
              <Link className="button primary" href="/shop">Discover the Collection</Link>
              <Link className="button secondary" href="/corporate">View Catalogue</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="container section">
        <p className="eyebrow">Curations</p>
        <h2 className="h2">Explore the Vault</h2>
        <div className="grid category-grid" style={{ marginTop: 40 }}>
          {categories.map((category) => (
            <Link key={category} className="category-card" href="/shop">
              <span className="category-icon">*</span>
              <strong className="eyebrow" style={{ color: "var(--walnut-2)" }}>{category}</strong>
            </Link>
          ))}
        </div>
      </section>

      <section className="band section">
        <div className="container">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "end", gap: 24, marginBottom: 40 }}>
            <div>
              <p className="eyebrow">Bestsellers</p>
              <h2 className="h2">Epicurean Selects</h2>
            </div>
            <Link className="button secondary" href="/shop">Shop All</Link>
          </div>
          <div className="grid product-grid">
            {storeProducts.slice(0, 4).map((product) => <ProductCard key={product.slug} product={product} />)}
          </div>
        </div>
      </section>

      <section className="container section">
        <div style={{ textAlign: "center", marginBottom: 40 }}>
          <p className="eyebrow">Curated Experiences</p>
          <h2 className="h2">Shop by Purpose</h2>
        </div>
        <div className="purpose-grid">
          <Link href="/gift-hampers" className="purpose-card large">
            <img className="image" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCeVNXvfcM4SE3lwzEBlAyIJd364CYzV6m5bCxpN5XztbB8-0XySESCu5CGATxj5oKdxlVObsGI_9OXNVczajOwBEjx_YjrEIivL1tPgHvckydCb_xA1MYTjXhTIio-FAGm8DwVtS2dspkBdvTRwPn_z2IBrEOmv9nP5oVtbcKg6st2tNbQ6lHQkwY-rpuxrw-niKt0-X_49zbQM3s0LBr9nX28cSS9HNlV2iNa36pgbtmuHrs9iF7vtz82oB5AnqPwBv782tItO0tP" alt="Wedding table with luxury gifting" />
            <div><h3 className="h2">Grand Weddings</h3><p>Bespoke favors that honor tradition.</p></div>
          </Link>
          <Link href="/corporate" className="purpose-card">
            <img className="image" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBcoviKEjt6gq_c6UpebYY6YlAGoeY4yvFsysiIL13WmigCkugv3yAwNAbwQQWVyLd-HG7EMkOrYhrHDUqk2xo3_cJkZln0y6WNSWrN4lv1N961Mr_7mU2g-Hb9Vul1gHsRuuBkljhKc3O8p4hUp2ZcuZ_sbusKQqiXVlGZ-qOdfdlvclMZyxnMqiJ9R3ctMKrwUWn4XOhxlIUQrlDIRx-my-tDIob62U7_4MkJ27tRrHlJN-rhVkfv7PcCZjCEAtb4Xb-DqdylxaZ9" alt="Corporate gifts" />
            <div><h3 className="h3">Corporate</h3><p>Shared success.</p></div>
          </Link>
          <Link href="/gift-hampers" className="purpose-card">
            <img className="image" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBdRU-0K4rLhV9Fgyfr8C0tJg_W7jMkOMzmYol8f72xVdgWoNXEcwHqRzxpe5pEHLYj2c0EffkdPAzdfHPrbRetEFjvxMhiQLNkrubaZaY3Y0x2vpnQn_KtMAaErS6UTNhoxAs7XMWYEVRqy7rNzsOJN5pIt_KCoVHC9xHFXCf-QhlW0VfWOEIKuj2Vl8hw2-C2tbSHxsRdqkGhBPBO39YFuNv5XrgMN9FcRDcZfemJQRO1IKUOcvsVNtgZ-SpMR7IElA75Ucyfz8rA" alt="Milestone hamper" />
            <div><h3 className="h3">Milestones</h3><p>Gifting the extraordinary.</p></div>
          </Link>
        </div>
      </section>

      <section className="band section">
        <div className="container grid story-grid">
          <div style={{ aspectRatio: "1", borderRadius: 18, overflow: "hidden" }}>
            <img className="image" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAPCoq8ovdHgk5aB7V4jqr9dH-s_5OgMeYSFvZndh_IIrYWEDGj8d8uLYEWUAJ9HkXzbKk_RENNZl0tdUa4PHejJqEYvq5CW14FdV-SApUCZCz1lB0sho2cm2aLdSRLHMVwgLkvQlewRp7JHWr83fuv2J7mvyGlwfwMSD25eS2Tyyv1mGmbv72Aja7VuEMBUGoy87O1IyZdTUTEspew2SU-D6kUxQ9_a0etz8DH1axLoe4KP4XxIVOvrT9XYUL8_1qW5xhZfmlapQ7q" alt="Artisan sorting walnuts" />
          </div>
          <div>
            <p className="eyebrow">Our Philosophy</p>
            <h2 className="h2">Conscious Indulgence</h2>
            <p className="muted">True luxury is found in the intersection of nature's bounty and human craftsmanship. Our journey begins in high-altitude orchards and ancient spice routes.</p>
            <p className="muted">We partner directly with farming cooperatives to keep every walnut ethical and every strand of saffron pure.</p>
            <Link className="button primary" href="/heritage">Our Sustainability Commitment</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
