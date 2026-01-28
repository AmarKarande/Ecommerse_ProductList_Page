// src/components/cart/CartDropdown.jsx
import { X } from "lucide-react";
import CartItem from "./CartItem";

export default function CartDropdown({ cartProps }) {
  const { cart, cartTotal, closeCart, updateQuantity, removeFromCart } =
    cartProps;

  return (
    <div className="absolute right-0 mt-2 w-72 bg-white border rounded-md shadow-lg z-10 p-4">
      <div className="flex justify-between items-center mb-4">
        <h3 className="font-medium">Your Cart</h3>
        <button
          onClick={closeCart}
          className="text-gray-500 hover:text-gray-700"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {cart.length === 0 ? (
        <p className="text-gray-500 text-center py-4">Your cart is empty</p>
      ) : (
        <>
          <div className="max-h-64 overflow-y-auto">
            {cart.map((item) => (
              <CartItem
                key={item.product.id}
                item={item}
                updateQuantity={updateQuantity}
                removeFromCart={removeFromCart}
              />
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
  );
}
