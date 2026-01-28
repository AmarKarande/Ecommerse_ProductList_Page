// src/components/product/ProductCard.jsx
import { Heart } from "lucide-react";

export default function ProductCard({ product, addToCart }) {
  return (
    <div className="bg-white rounded-lg border overflow-hidden shadow-sm hover:shadow-md transition">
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
        <div className="text-sm text-gray-500 mb-1">{product.brand}</div>
        <h3 className="font-medium text-gray-800 mb-1">{product.name}</h3>
        <div className="flex items-center mb-2">
          <div className="text-yellow-400 mr-1">★</div>
          <div className="text-sm text-gray-600">{product.rating}</div>
        </div>
        <p className="text-sm text-gray-600 mb-4 line-clamp-2">
          {product.description}
        </p>
        <div className="flex items-center justify-between">
          <div className="font-bold text-lg">${product.price.toFixed(2)}</div>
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
  );
}
