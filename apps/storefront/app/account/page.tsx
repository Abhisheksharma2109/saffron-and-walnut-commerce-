"use client";

import { useState } from "react";
import Link from "next/link";
import { loginCustomer, registerCustomer } from "@/lib/commerce";
import { useCustomer } from "@/components/customer-provider";

type Mode = "login" | "register";

export default function AccountPage() {
  const [mode, setMode] = useState<Mode>("login");
  const [status, setStatus] = useState("Create an account or sign in. Medusa auth is attempted first, then the local storefront session is used while the API is offline.");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { customer, login, register, socialLogin, logout } = useCustomer();

  async function handleSocialLogin(provider: "google" | "facebook") {
    setIsSubmitting(true);
    try {
      const signedInCustomer = await socialLogin(provider);
      setStatus(`Signed in with ${provider === "google" ? "Google" : "Facebook"} as ${signedInCustomer.email}. Production OAuth can be connected through Medusa.`);
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const email = String(form.get("email") ?? "");
    const password = String(form.get("password") ?? "");

    setIsSubmitting(true);
    setStatus("Contacting customer service...");

    try {
      if (mode === "login") {
        await loginCustomer({ email, password });
        await login({ email, password });
        setStatus("Signed in successfully. Your customer session is active.");
      } else {
        await registerCustomer({
          email,
          password,
          firstName: String(form.get("firstName") ?? ""),
          lastName: String(form.get("lastName") ?? "")
        });
        await register({
          email,
          password,
          firstName: String(form.get("firstName") ?? ""),
          lastName: String(form.get("lastName") ?? "")
        });
        setStatus("Account created. You can now continue to checkout or manage gifting details.");
      }
    } catch {
      try {
        if (mode === "login") {
          await login({ email, password });
          setStatus("Signed in with the local storefront session. Production will use Medusa customer auth.");
        } else {
          await register({
            email,
            password,
            firstName: String(form.get("firstName") ?? ""),
            lastName: String(form.get("lastName") ?? "")
          });
          setStatus("Account created locally. Production will create this customer in Medusa.");
        }
      } catch (error) {
        setStatus(error instanceof Error ? error.message : "Unable to complete customer authentication.");
      }
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="container section">
      <div style={{ marginBottom: 44 }}>
        <p className="eyebrow">Customer Atelier</p>
        <h1 className="h1">Your Account</h1>
        <p className="muted" style={{ maxWidth: 760, fontSize: 18 }}>
          Sign in to view orders, save addresses, manage gifting preferences, and move through checkout faster.
        </p>
      </div>

      <div className="account-shell">
        <section className="account-panel">
          {customer ? (
            <div style={{ display: "grid", gap: 20 }}>
              <p className="eyebrow">Signed In</p>
              <h2 className="h2" style={{ fontSize: 38 }}>Welcome, {customer.firstName}</h2>
              <p className="muted">You are signed in as {customer.email}. Your account is ready for saved addresses, faster checkout, and order tracking.</p>
              <div className="account-list">
                <AccountItem href="/account/orders" title="Recent Orders" value="View order history and shipment status." />
                <AccountItem href="/account/addresses" title="Saved Addresses" value="Manage delivery addresses for home, office, and recipients." />
              </div>
              <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                <Link className="button primary" href="/checkout">Continue to Checkout</Link>
                <Link className="button secondary" href="/shop">Shop More</Link>
                <button className="button secondary" onClick={logout} type="button">Sign Out</button>
              </div>
            </div>
          ) : (
          <>
          <div className="account-tabs" role="tablist" aria-label="Account forms">
            <button className={`account-tab ${mode === "login" ? "active" : ""}`} onClick={() => setMode("login")} type="button">Sign In</button>
            <button className={`account-tab ${mode === "register" ? "active" : ""}`} onClick={() => setMode("register")} type="button">Register</button>
          </div>

          <form onSubmit={handleSubmit} style={{ display: "grid", gap: 20 }}>
            {mode === "register" ? (
              <div className="grid" style={{ gridTemplateColumns: "1fr 1fr" }}>
                <Field name="firstName" label="First Name" placeholder="Ananya" />
                <Field name="lastName" label="Last Name" placeholder="Varma" />
              </div>
            ) : null}
            <Field name="email" label="Email Address" placeholder="you@example.com" type="email" />
            <Field name="password" label="Password" placeholder="Enter password" type="password" />
            <button className="button primary" disabled={isSubmitting} type="submit">
              {isSubmitting ? "Please Wait" : mode === "login" ? "Sign In" : "Create Account"}
            </button>
          </form>

          <div style={{ display: "grid", gap: 12, marginTop: 24 }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr auto 1fr", alignItems: "center", gap: 12, color: "rgba(61,43,31,0.5)", fontSize: 12, letterSpacing: "0.12em", textTransform: "uppercase" }}>
              <span style={{ height: 1, background: "var(--surface-border)" }} />
              <span>or continue with</span>
              <span style={{ height: 1, background: "var(--surface-border)" }} />
            </div>
            <div className="social-login-grid">
              <button className="social-login-button" disabled={isSubmitting} onClick={() => handleSocialLogin("google")} type="button">
                <span className="social-mark google">G</span>
                Google
              </button>
              <button className="social-login-button" disabled={isSubmitting} onClick={() => handleSocialLogin("facebook")} type="button">
                <span className="social-mark facebook">f</span>
                Facebook
              </button>
            </div>
          </div>

          <p className="muted" style={{ marginTop: 22 }}>{status}</p>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 18 }}>
            <Link className="button secondary" href="/checkout">Continue to Checkout</Link>
            <Link className="button secondary" href="/shop">Browse the Shop</Link>
          </div>
          </>
          )}
        </section>

        <aside>
          <div className="card" style={{ padding: 30, marginBottom: 24 }}>
            <p className="eyebrow">Account Benefits</p>
            <h2 className="h2" style={{ fontSize: 38 }}>A quieter checkout ritual</h2>
            <p className="muted">Customer accounts are designed for repeat buyers, gifting-heavy customers, and corporate concierge workflows.</p>
          </div>

          <div className="account-list">
            <AccountItem href="/account/orders" title="Recent Orders" value="Track paid, preparing, shipped, and delivered orders." />
            <AccountItem href="/account/addresses" title="Saved Addresses" value="Keep home, office, and recipient addresses ready for gifting." />
            <AccountItem href="/account/gifting-preferences" title="Gifting Preferences" value="Save handwritten notes, gift wrap choices, and corporate branding notes." />
            <AccountItem href="/corporate" title="Corporate Access" value="Link bulk enquiries and account-managed orders to the same customer profile." />
          </div>
        </aside>
      </div>
    </main>
  );
}

function Field({ label, name, placeholder, type = "text" }: { label: string; name: string; placeholder: string; type?: string }) {
  return (
    <label className="field">
      <span>{label}</span>
      <input className="form-control" name={name} placeholder={placeholder} required type={type} />
    </label>
  );
}

function AccountItem({ href, title, value }: { href: string; title: string; value: string }) {
  return (
    <Link className="account-list-item" href={href}>
      <strong>{title}</strong>
      <span className="muted" style={{ maxWidth: 360 }}>{value}</span>
    </Link>
  );
}
