import { useState, useEffect } from "react";
import {
  ShoppingCart,
  Search,
  X,
  ChevronDown,
  ChevronUp,
  Filter,
  Heart,
} from "lucide-react";

export default function EcommerceProductPage() {
  // Product data
  const initialProducts = [
    {
      id: 1,
      name: "Wireless Noise-Cancelling Headphones",
      price: 199.99,
      category: "Electronics",
      rating: 4.5,
      image: "/api/placeholder/300/300",
      description:
        "Premium wireless headphones with active noise cancellation.",
      brand: "SoundMax",
      inStock: true,
    },
    {
      id: 2,
      name: "Ergonomic Office Chair",
      price: 249.99,
      category: "Furniture",
      rating: 4.2,
      image: "/api/placeholder/300/300",
      description: "Comfortable ergonomic office chair with lumbar support.",
      brand: "ComfortPlus",
      inStock: true,
    },
    {
      id: 3,
      name: "Smart Fitness Watch",
      price: 149.99,
      category: "Electronics",
      rating: 4.7,
      image: "/api/placeholder/300/300",
      description: "Track your fitness goals with this premium smartwatch.",
      brand: "FitTech",
      inStock: false,
    },
    {
      id: 4,
      name: "Stainless Steel Water Bottle",
      price: 29.99,
      category: "Kitchen",
      rating: 4.8,
      image: "/api/placeholder/300/300",
      description:
        "Double-walled insulated water bottle that keeps drinks cold for 24 hours.",
      brand: "HydroLife",
      inStock: true,
    },
    {
      id: 5,
      name: "Organic Cotton T-Shirt",
      price: 24.99,
      category: "Clothing",
      rating: 4.0,
      image: "/api/placeholder/300/300",
      description: "Soft and comfortable organic cotton t-shirt.",
      brand: "EcoWear",
      inStock: true,
    },
    {
      id: 6,
      name: "Professional DSLR Camera",
      price: 899.99,
      category: "Electronics",
      rating: 4.9,
      image: "https://via.placeholder.com/300",
      description: "High-performance DSLR camera for professional photography.",
      brand: "PhotoPro",
      inStock: true,
    },
  ];

  // States
  const [products, setProducts] = useState(initialProducts);
  const [filteredProducts, setFilteredProducts] = useState(initialProducts);
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [priceRange, setPriceRange] = useState({ min: 0, max: 1000 });
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [sortBy, setSortBy] = useState("default");
  const [showFilters, setShowFilters] = useState(false);
  const [stockFilter, setStockFilter] = useState("all");

  // Extract unique categories
  const categories = [
    "All",
    ...new Set(products.map((product) => product.category)),
  ];

  // Filter and sort products
  useEffect(() => {
    let result = [...products];

    // Search query filter
    if (searchQuery) {
      result = result.filter(
        (product) =>
          product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          product.description
            .toLowerCase()
            .includes(searchQuery.toLowerCase()) ||
          product.brand.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Category filter
    if (categoryFilter !== "All") {
      result = result.filter((product) => product.category === categoryFilter);
    }

    // Price range filter
    result = result.filter(
      (product) =>
        product.price >= priceRange.min && product.price <= priceRange.max
    );

    // Stock filter
    if (stockFilter === "inStock") {
      result = result.filter((product) => product.inStock);
    } else if (stockFilter === "outOfStock") {
      result = result.filter((product) => !product.inStock);
    }

    // Sort
    if (sortBy === "priceLow") {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === "priceHigh") {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === "rating") {
      result.sort((a, b) => b.rating - a.rating);
    }

    setFilteredProducts(result);
  }, [products, searchQuery, categoryFilter, priceRange, sortBy, stockFilter]);

  // Cart functions
  const addToCart = (product) => {
    const existingItem = cart.find((item) => item.product.id === product.id);

    if (existingItem) {
      setCart(
        cart.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      setCart([...cart, { product, quantity: 1 }]);
    }
  };

  const removeFromCart = (productId) => {
    setCart(cart.filter((item) => item.product.id !== productId));
  };

  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(productId);
      return;
    }

    setCart(
      cart.map((item) =>
        item.product.id === productId
          ? { ...item, quantity: newQuantity }
          : item
      )
    );
  };

  const cartTotal = cart.reduce(
    (total, item) => total + item.product.price * item.quantity,
    0
  );

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      {/* Header/Navigation */}
      <header className="bg-white shadow-sm py-4 px-6">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="font-bold text-xl text-indigo-600">ShopNow</div>

          <div className="flex items-center space-x-6">
            <div className="relative">
              <button
                onClick={() => setShowCart(!showCart)}
                className="flex items-center text-gray-700 hover:text-indigo-600"
              >
                <ShoppingCart className="h-6 w-6" />
                {cart.length > 0 && (
                  <span className="absolute -top-2 -right-2 bg-indigo-600 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                    {cart.reduce((total, item) => total + item.quantity, 0)}
                  </span>
                )}
              </button>

              {/* Cart Dropdown */}
              {showCart && (
                <div className="absolute right-0 mt-2 w-72 bg-white border rounded-md shadow-lg z-10 p-4">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="font-medium">Your Cart</h3>
                    <button
                      onClick={() => setShowCart(false)}
                      className="text-gray-500 hover:text-gray-700"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>

                  {cart.length === 0 ? (
                    <p className="text-gray-500 text-center py-4">
                      Your cart is empty
                    </p>
                  ) : (
                    <>
                      <div className="max-h-64 overflow-y-auto">
                        {cart.map((item) => (
                          <div
                            key={item.product.id}
                            className="flex items-center py-2 border-b"
                          >
                            <img
                              src={item.product.image}
                              alt={item.product.name}
                              className="h-12 w-12 object-cover rounded"
                            />
                            <div className="ml-3 flex-1">
                              <p className="text-sm font-medium">
                                {item.product.name}
                              </p>
                              <p className="text-xs text-gray-500">
                                ${item.product.price.toFixed(2)}
                              </p>
                            </div>
                            <div className="flex items-center">
                              <button
                                onClick={() =>
                                  updateQuantity(
                                    item.product.id,
                                    item.quantity - 1
                                  )
                                }
                                className="text-gray-500 hover:text-indigo-600 px-1"
                              >
                                -
                              </button>
                              <span className="px-2 text-sm">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() =>
                                  updateQuantity(
                                    item.product.id,
                                    item.quantity + 1
                                  )
                                }
                                className="text-gray-500 hover:text-indigo-600 px-1"
                              >
                                +
                              </button>
                              <button
                                onClick={() => removeFromCart(item.product.id)}
                                className="ml-2 text-red-500 hover:text-red-700"
                              >
                                <X className="h-4 w-4" />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                      <div className="mt-4 pt-2 border-t">
                        <div className="flex justify-between font-medium">
                          <span>Total:</span>
                          <span>${cartTotal.toFixed(2)}</span>
                        </div>
                        <button className="mt-4 w-full bg-indigo-600 text-white py-2 px-4 rounded hover:bg-indigo-700 transition">
                          Checkout
                        </button>
                      </div>
                    </>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl mx-auto px-4 py-8 w-full">
        {/* Search and Filter Row */}
        <div className="mb-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          {/* Search */}
          <div className="relative flex-1">
            <input
              type="text"
              placeholder="Search products..."
              className="w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <Search className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
          </div>

          {/* Sort */}
          <div className="md:w-48">
            <select
              className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="default">Sort by</option>
              <option value="priceLow">Price: Low to High</option>
              <option value="priceHigh">Price: High to Low</option>
              <option value="rating">Rating</option>
            </select>
          </div>

          {/* Filter Toggle (Mobile) */}
          <button
            className="md:hidden flex items-center bg-white p-2 border rounded-lg"
            onClick={() => setShowFilters(!showFilters)}
          >
            <Filter className="h-5 w-5 mr-2" />
            Filters
            {showFilters ? (
              <ChevronUp className="h-4 w-4 ml-1" />
            ) : (
              <ChevronDown className="h-4 w-4 ml-1" />
            )}
          </button>
        </div>

        <div className="flex flex-col md:flex-row gap-6">
          {/* Filters - left sidebar on desktop, collapsible on mobile */}
          <div
            className={`${
              showFilters ? "block" : "hidden"
            } md:block md:w-64 bg-white p-4 rounded-lg shadow-sm border`}
          >
            <h3 className="font-medium text-lg mb-4">Filters</h3>

            {/* Category Filter */}
            <div className="mb-6">
              <h4 className="font-medium mb-2">Category</h4>
              <div className="space-y-2">
                {categories.map((category) => (
                  <label key={category} className="flex items-center">
                    <input
                      type="radio"
                      name="category"
                      checked={categoryFilter === category}
                      onChange={() => setCategoryFilter(category)}
                      className="mr-2"
                    />
                    {category}
                  </label>
                ))}
              </div>
            </div>

            {/* Price Range Filter */}
            <div className="mb-6">
              <h4 className="font-medium mb-2">Price Range</h4>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  min="0"
                  max={priceRange.max}
                  value={priceRange.min}
                  onChange={(e) =>
                    setPriceRange({
                      ...priceRange,
                      min: Number(e.target.value),
                    })
                  }
                  className="w-24 p-1 border rounded"
                />
                <span>to</span>
                <input
                  type="number"
                  min={priceRange.min}
                  value={priceRange.max}
                  onChange={(e) =>
                    setPriceRange({
                      ...priceRange,
                      max: Number(e.target.value),
                    })
                  }
                  className="w-24 p-1 border rounded"
                />
              </div>
            </div>

            {/* Stock Filter */}
            <div className="mb-6">
              <h4 className="font-medium mb-2">Availability</h4>
              <div className="space-y-2">
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="stock"
                    checked={stockFilter === "all"}
                    onChange={() => setStockFilter("all")}
                    className="mr-2"
                  />
                  All
                </label>
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="stock"
                    checked={stockFilter === "inStock"}
                    onChange={() => setStockFilter("inStock")}
                    className="mr-2"
                  />
                  In Stock
                </label>
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="stock"
                    checked={stockFilter === "outOfStock"}
                    onChange={() => setStockFilter("outOfStock")}
                    className="mr-2"
                  />
                  Out of Stock
                </label>
              </div>
            </div>

            {/* Clear Filters */}
            <button
              className="w-full py-2 px-4 border border-gray-300 rounded-lg hover:bg-gray-50"
              onClick={() => {
                setSearchQuery("");
                setCategoryFilter("All");
                setPriceRange({ min: 0, max: 1000 });
                setSortBy("default");
                setStockFilter("all");
              }}
            >
              Clear All
            </button>
          </div>

          {/* Product Listing */}
          <div className="flex-1">
            {filteredProducts.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-gray-500">
                  No products found matching your criteria.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map((product) => (
                  <div
                    key={product.id}
                    className="bg-white rounded-lg border overflow-hidden shadow-sm hover:shadow-md transition"
                  >
                    <div className="relative">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-48 object-cover"
                      />
                      <button className="absolute top-2 right-2 p-1.5 bg-white rounded-full shadow hover:bg-gray-100">
                        <Heart className="h-4 w-4 text-gray-500 hover:text-red-500" />
                      </button>
                      {!product.inStock && (
                        <div className="absolute top-2 left-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
                          Out of Stock
                        </div>
                      )}
                    </div>
                    <div className="p-4">
                      <div className="text-sm text-gray-500 mb-1">
                        {product.brand}
                      </div>
                      <h3 className="font-medium text-gray-800 mb-1">
                        {product.name}
                      </h3>
                      <div className="flex items-center mb-2">
                        <div className="text-yellow-400 mr-1">★</div>
                        <div className="text-sm text-gray-600">
                          {product.rating}
                        </div>
                      </div>
                      <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                        {product.description}
                      </p>
                      <div className="flex items-center justify-between">
                        <div className="font-bold text-lg">
                          ${product.price.toFixed(2)}
                        </div>
                        <button
                          onClick={() => product.inStock && addToCart(product)}
                          disabled={!product.inStock}
                          className={`py-1.5 px-3 rounded-lg text-sm font-medium ${
                            product.inStock
                              ? "bg-indigo-600 text-white hover:bg-indigo-700"
                              : "bg-gray-300 text-gray-500 cursor-not-allowed"
                          }`}
                        >
                          {product.inStock ? "Add to Cart" : "Sold Out"}
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-6">
        <div className="max-w-7xl mx-auto px-4 text-center text-sm">
          <p>© 2025 ShopNow. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
