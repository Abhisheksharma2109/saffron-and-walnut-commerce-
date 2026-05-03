import { notFound } from "next/navigation";
import { ProductCard } from "@/components/product-card";
import { formatPrice, getProduct, products } from "@/lib/data";
import { ProductActions } from "@/components/product-actions";

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  return (
    <main className="container section">
      <div className="grid product-hero">
        <div className="product-image" style={{ aspectRatio: "1 / 1.12" }}>
          <img className="image" src={product.image} alt={product.name} />
          {product.badge ? <span className="badge">{product.badge}</span> : null}
        </div>
        <section>
          <p className="eyebrow">Origin: {product.origin}</p>
          <h1 className="h1" style={{ fontSize: "clamp(42px, 5vw, 64px)" }}>{product.name}</h1>
          <p className="muted">Rating {product.rating}/5 ({Math.round(product.rating * 16)} Discerning Voices)</p>
          <div className="card" style={{ padding: 24, margin: "28px 0" }}>
            <div style={{ display: "flex", alignItems: "baseline", gap: 12 }}>
              <strong className="h2" style={{ fontSize: 36 }}>{formatPrice(product.price)}</strong>
              {product.compareAt ? <span className="muted" style={{ textDecoration: "line-through" }}>{formatPrice(product.compareAt)}</span> : null}
              {product.compareAt ? <span className="eyebrow" style={{ marginLeft: "auto" }}>18% Off</span> : null}
            </div>
            <p className="muted" style={{ margin: "8px 0 0" }}>Inclusive of all taxes. India and global shipping configured at checkout.</p>
          </div>
          <p className="muted">{product.description}</p>
          <ProductActions product={product} />
          <div className="grid" style={{ gridTemplateColumns: "repeat(2, 1fr)", marginTop: 36 }}>
            {product.details.map((detail) => <span key={detail}>* {detail}</span>)}
          </div>
        </section>
      </div>

      <section className="section grid story-grid">
        <div className="product-image" style={{ aspectRatio: "4 / 5" }}>
          <img className="image" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBx3xh558T90Co9wu2co_NMmdpgtDMLYk1Ah6MIkQqS73zR-kU4xWvax9_BpA0OxlJxxntzfGR6Td8BYB8maful0RkMg8cLwi4XYDcQPthL7n0rVtfUayx-mfiqd3EpPjpbr5Ac4nElmiSqsO2bl-sgMvQABijS2fd_9AeYrnOVzmQ5XYMtE2T3enQ1cxFCHH8mZuoZ3oViSGMQYdagYvBTJTX17zSYcWmdYmBLKF371Mq5GA6RIxQIhrZ-VFQS2_QZfIjAbCzsX57M" alt="Orchard at golden hour" />
        </div>
        <div>
          <h2 className="h2">The Heritage</h2>
          <p className="muted">Nurtured by mineral-rich glacial waters, these ingredients are not just a snack, but a legacy. Each batch is hand-sorted to ensure only the most robust harvest reaches your table.</p>
          <p className="muted">The intense temperature variation of the valley concentrates essential oils, creating a rich flavor that lingers long after the first bite.</p>
        </div>
      </section>

      <section>
        <h2 className="h2">Discerning Voices</h2>
        <div className="grid product-grid" style={{ marginTop: 28 }}>
          {products.filter((item) => item.slug !== product.slug).slice(0, 3).map((item) => <ProductCard key={item.slug} product={item} />)}
        </div>
      </section>
    </main>
  );
}
