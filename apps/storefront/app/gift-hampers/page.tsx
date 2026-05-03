import { ProductCard } from "@/components/product-card";
import { products } from "@/lib/data";

export default function GiftHampersPage() {
  return (
    <main className="container section">
      <p className="eyebrow">Gifting Atelier</p>
      <h1 className="h1">Gift Hampers</h1>
      <p className="muted" style={{ maxWidth: 760, fontSize: 18 }}>Walnut-finished boxes, handmade paper, handwritten notes, and rare harvests for weddings, festivals, milestones, and executive gifting.</p>
      <div className="grid product-grid" style={{ marginTop: 44 }}>
        {products.filter((product) => product.category.includes("Gift") || product.category.includes("Corporate") || product.badge).map((product) => <ProductCard key={product.slug} product={product} />)}
      </div>
    </main>
  );
}
