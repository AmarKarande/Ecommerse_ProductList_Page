import { initialProducts } from "./data/products";
import { useCart } from "./hooks/useCart";
import { useProductFilters } from "./hooks/useProductFilters";
import Layout from "./components/layout/layout";
import ProductFilters from "./components/product/ProductFilters";
import ProductGrid from "./components/product/ProductGrid";

function App() {
  const cartProps = useCart();
  const filterProps = useProductFilters(initialProducts);

  return (
    <Layout cartProps={cartProps}>
      <div className="flex flex-col md:flex-row gap-6">
        {/* Left sidebar with filters */}
        <div className="md:w-64">
          <ProductFilters filterProps={filterProps} />
        </div>

        {/* Product grid */}
        <div className="flex-1">
          <ProductGrid
            products={filterProps.filteredProducts}
            addToCart={cartProps.addToCart}
          />
        </div>
      </div>
    </Layout>
  );
}

export default App;
