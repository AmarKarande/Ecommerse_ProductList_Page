// src/components/layout/Layout.jsx
import Header from "./Header";
import Footer from "./Footer";

export default function Layout({ children, cartProps }) {
  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <Header cartProps={cartProps} />
      <main className="flex-1 max-w-7xl mx-auto px-4 py-8 w-full">
        {children}
      </main>
      <Footer />
    </div>
  );
}
