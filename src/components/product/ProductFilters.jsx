// src/components/product/ProductFilters.jsx
import { Search, Filter, ChevronDown, ChevronUp } from "lucide-react";

export default function ProductFilters({ filterProps }) {
  const {
    categories,
    searchQuery,
    setSearchQuery,
    priceRange,
    setPriceRange,
    categoryFilter,
    setCategoryFilter,
    sortBy,
    setSortBy,
    showFilters,
    setShowFilters,
    stockFilter,
    setStockFilter,
    resetFilters,
  } = filterProps;

  return (
    <>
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
                setPriceRange({ ...priceRange, min: Number(e.target.value) })
              }
              className="w-24 p-1 border rounded"
            />
            <span>to</span>
            <input
              type="number"
              min={priceRange.min}
              value={priceRange.max}
              onChange={(e) =>
                setPriceRange({ ...priceRange, max: Number(e.target.value) })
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
          onClick={resetFilters}
        >
          Clear All
        </button>
      </div>
    </>
  );
}
