// src/hooks/useProductFilters.js
import { useState, useEffect } from "react";

export function useProductFilters(initialProducts) {
  const [products] = useState(initialProducts);
  const [filteredProducts, setFilteredProducts] = useState(initialProducts);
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

  const resetFilters = () => {
    setSearchQuery("");
    setCategoryFilter("All");
    setPriceRange({ min: 0, max: 1000 });
    setSortBy("default");
    setStockFilter("all");
  };

  return {
    filteredProducts,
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
  };
}
