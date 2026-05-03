import type { Metadata } from "next";
import { Noto_Serif, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/components/cart-provider";
import { CustomerProvider } from "@/components/customer-provider";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";

const serif = Noto_Serif({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-serif"
});

const sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans"
});

export const metadata: Metadata = {
  title: "Saffron & Walnut | Artisanal Gourmet Gifting",
  description: "Modern Indian luxury gifting with saffron, walnuts, dry fruits, teas, and bespoke corporate hampers."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body>
        <CustomerProvider>
          <CartProvider>
            <Header />
            {children}
            <Footer />
          </CartProvider>
        </CustomerProvider>
      </body>
    </html>
  );
}
