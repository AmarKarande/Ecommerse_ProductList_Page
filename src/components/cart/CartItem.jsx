// src/components/cart/CartItem.jsx
import { X } from "lucide-react";

export default function CartItem({ item, updateQuantity, removeFromCart }) {
  return (
    <div className="flex items-center py-2 border-b">
      <img
        src={item.product.image}
        alt={item.product.name}
        className="h-12 w-12 object-cover rounded"
      />
      <div className="ml-3 flex-1">
        <p className="text-sm font-medium">{item.product.name}</p>
        <p className="text-xs text-gray-500">
          ${item.product.price.toFixed(2)}
        </p>
      </div>
      <div className="flex items-center">
        <button
          onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
          className="text-gray-500 hover:text-indigo-600 px-1"
        >
          -
        </button>
        <span className="px-2 text-sm">{item.quantity}</span>
        <button
          onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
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
  );
}
