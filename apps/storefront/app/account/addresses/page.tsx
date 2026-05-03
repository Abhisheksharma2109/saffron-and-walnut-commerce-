import Link from "next/link";

const addresses = [
  { label: "Home", detail: "Bandra West, Mumbai, Maharashtra 400050" },
  { label: "Office", detail: "Cyber City, Gurugram, Haryana 122002" }
];

export default function AddressesPage() {
  return (
    <main className="container section">
      <p className="eyebrow">Account</p>
      <h1 className="h1">Saved Addresses</h1>
      <p className="muted" style={{ maxWidth: 720 }}>Keep home, office, and recipient addresses ready for faster checkout and gifting deliveries.</p>
      <div className="account-list" style={{ marginTop: 36 }}>
        {addresses.map((address) => (
          <Link className="account-list-item" href="/checkout" key={address.label}>
            <strong>{address.label}</strong>
            <span className="muted">{address.detail}</span>
          </Link>
        ))}
      </div>
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 28 }}>
        <Link className="button primary" href="/checkout">Use at Checkout</Link>
        <Link className="button secondary" href="/account">Back to Account</Link>
      </div>
    </main>
  );
}
