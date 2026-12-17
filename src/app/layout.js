import "./globals.css";

export const metadata = {
  title: "Product Catalog",
  description: "Browse, filter and buy products",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gray-50">{children}</body>
    </html>
  );
}
