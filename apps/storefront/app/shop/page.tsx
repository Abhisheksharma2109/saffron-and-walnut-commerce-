import { ProductCard } from "@/components/product-card";
import { getStoreProducts } from "@/lib/medusa-products";

export default async function ShopPage() {
  const products = await getStoreProducts();
  const categories = Array.from(new Set(products.map((product) => product.category)));

  return (
    <main className="container section">
      <div style={{ marginBottom: 56 }}>
        <p className="eyebrow">All Gourmet Goods</p>
        <h1 className="h1">All Gourmet Goods</h1>
        <p className="muted" style={{ maxWidth: 760, fontSize: 18 }}>
          Discover handpicked artisanal treasures, from sun-dried exotic fruits to rare heritage spices, designed for the discerning palate.
        </p>
      </div>
      <div className="shop-layout">
        <aside className="filters">
          <section>
            <p className="eyebrow">Category</p>
            {categories.map((category) => (
              <label key={category} style={{ display: "flex", gap: 10, marginTop: 14 }}>
                <input type="checkbox" defaultChecked={category === "Exotic Fruits"} />
                <span>{category}</span>
              </label>
            ))}
          </section>
          <section>
            <p className="eyebrow">Price Range</p>
            <input aria-label="Price range" type="range" min="500" max="10000" defaultValue="5200" style={{ width: "100%" }} />
            <div style={{ display: "flex", justifyContent: "space-between", color: "var(--muted)", fontSize: 12 }}>
              <span>INR 500</span><span>INR 10,000</span>
            </div>
          </section>
          <section>
            <p className="eyebrow">Weight</p>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              {["250g", "500g", "1kg", "Gift Box"].map((weight) => <button className="button secondary" key={weight}>{weight}</button>)}
            </div>
          </section>
        </aside>
        <section className="grid product-grid">
          {products.map((product) => <ProductCard key={product.slug} product={product} />)}
        </section>
      </div>
    </main>
  );
}
