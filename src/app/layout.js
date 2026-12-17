import SiteHeader from "@/components/SiteHeader";
import { CartProvider } from "@/context/CartContext";
import "./globals.css";

export const metadata = {
  title: "Product Catalog",
  description: "Browse, filter and buy products",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gray-50">
        {/* Around the header too, because it shows the number of items. */}
        <CartProvider>
          <SiteHeader />
          {children}
        </CartProvider>
      </body>
    </html>
  );
}
