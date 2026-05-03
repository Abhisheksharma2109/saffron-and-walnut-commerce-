"use client";

import Link from "next/link";
import { useCart } from "@/components/cart-provider";
import { useCustomer } from "@/components/customer-provider";

export function Header() {
  const { count } = useCart();
  const { customer } = useCustomer();

  return (
    <header className="header">
      <div className="container header-inner">
        <Link className="brand" href="/">Saffron & Walnut</Link>
        <nav className="nav" aria-label="Main navigation">
          <Link href="/shop">Exotic Fruits</Link>
          <Link href="/gift-hampers">Gifts</Link>
          <Link href="/shop">Subscriptions</Link>
          <Link href="/heritage">Heritage</Link>
          <Link href="/corporate">Corporate</Link>
        </nav>
        <div className="header-actions">
          <button className="icon-button" aria-label="Search">Search</button>
          <Link className="icon-button" aria-label="Account" href="/account">{customer ? customer.firstName : "Account"}</Link>
          <Link className="icon-button" aria-label="Cart" href="/cart">
            Bag
            {count > 0 ? <span className="cart-dot">{count}</span> : null}
          </Link>
        </div>
      </div>
    </header>
  );
}
