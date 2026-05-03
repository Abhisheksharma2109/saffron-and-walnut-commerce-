import Link from "next/link";
import { formatPrice, products } from "@/lib/data";

const sampleOrders = [
  { id: "SW-9021", status: "Preparing", date: "May 2, 2026", total: products[2].price, product: products[2] },
  { id: "SW-9018", status: "Delivered", date: "April 24, 2026", total: products[0].price + products[1].price, product: products[0] }
];

export default function OrdersPage() {
  return (
    <main className="container section">
      <p className="eyebrow">Account</p>
      <h1 className="h1">Recent Orders</h1>
      <p className="muted" style={{ maxWidth: 720 }}>Track paid, preparing, shipped, and delivered orders. These sample orders will sync from Medusa once the backend is live.</p>
      <div className="account-list" style={{ marginTop: 36 }}>
        {sampleOrders.map((order) => (
          <Link className="account-list-item" href="/checkout" key={order.id}>
            <div>
              <strong>{order.id}</strong>
              <p className="muted" style={{ margin: "6px 0 0" }}>{order.product.name} · {order.date}</p>
            </div>
            <div style={{ textAlign: "right" }}>
              <strong>{order.status}</strong>
              <p className="price" style={{ margin: "6px 0 0" }}>{formatPrice(order.total)}</p>
            </div>
          </Link>
        ))}
      </div>
      <Link className="button secondary" style={{ marginTop: 28 }} href="/account">Back to Account</Link>
    </main>
  );
}
