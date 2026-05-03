import { getMedusaProducts } from "@/lib/commerce";
import { products, type Product } from "@/lib/data";

type MedusaProduct = {
  id: string;
  title: string;
  handle: string;
  description?: string | null;
  thumbnail?: string | null;
  collection?: { title?: string | null } | null;
  variants?: Array<{
    id: string;
    title?: string | null;
    calculated_price?: {
      calculated_amount?: number | null;
    } | null;
    prices?: Array<{ amount?: number | null }> | null;
  }>;
};

function mapMedusaProduct(product: MedusaProduct): Product {
  const variant = product.variants?.[0];
  const amount = variant?.calculated_price?.calculated_amount ?? variant?.prices?.[0]?.amount ?? 0;
  const fallback = products.find((item) => item.slug === product.handle);

  return {
    slug: product.handle,
    medusaVariantId: variant?.id,
    name: product.title,
    category: product.collection?.title ?? fallback?.category ?? "Gourmet Goods",
    origin: fallback?.origin ?? "Saffron & Walnut",
    price: amount > 0 ? Math.round(amount / 100) : fallback?.price ?? 0,
    weight: variant?.title ?? fallback?.weight ?? "Signature",
    badge: fallback?.badge,
    rating: fallback?.rating ?? 5,
    image: product.thumbnail ?? fallback?.image ?? products[0].image,
    description: product.description ?? fallback?.description ?? "A Saffron & Walnut selection synced from Medusa.",
    details: fallback?.details ?? ["Medusa product", "Inventory managed", "Checkout ready", "Customer account compatible"]
  };
}

export async function getStoreProducts() {
  try {
    const data = await getMedusaProducts();
    const medusaProducts = (data.products ?? []) as MedusaProduct[];
    if (medusaProducts.length > 0) {
      return medusaProducts.map(mapMedusaProduct);
    }
  } catch {
    return products;
  }

  return products;
}
