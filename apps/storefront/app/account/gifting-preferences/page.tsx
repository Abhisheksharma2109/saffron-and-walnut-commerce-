import Link from "next/link";

const preferences = [
  "Handwritten note on ivory card",
  "Walnut-finish gift wrap",
  "No invoice inside gift parcel",
  "Festival-ready ribbon and seal"
];

export default function GiftingPreferencesPage() {
  return (
    <main className="container section">
      <p className="eyebrow">Account</p>
      <h1 className="h1">Gifting Preferences</h1>
      <p className="muted" style={{ maxWidth: 720 }}>Save your recurring gifting details so every checkout keeps the same careful finish.</p>
      <div className="account-list" style={{ marginTop: 36 }}>
        {preferences.map((preference) => (
          <Link className="account-list-item" href="/gift-hampers" key={preference}>
            <strong>{preference}</strong>
            <span className="muted">Edit during hamper selection</span>
          </Link>
        ))}
      </div>
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 28 }}>
        <Link className="button primary" href="/gift-hampers">Browse Hampers</Link>
        <Link className="button secondary" href="/account">Back to Account</Link>
      </div>
    </main>
  );
}
