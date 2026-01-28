// src/components/layout/Header.jsx
import { ShoppingCart } from "lucide-react";
import CartDropdown from "../cart/CartDropdown";

export default function Header({ cartProps }) {
  const { showCart, toggleCart, cartItemsCount } = cartProps;

  return (
    <header className="bg-white shadow-sm py-4 px-6">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div className="font-bold text-xl text-indigo-600">ShopNow</div>

        <div className="flex items-center space-x-6">
          <div className="relative">
            <button
              onClick={toggleCart}
              className="flex items-center text-gray-700 hover:text-indigo-600"
            >
              <ShoppingCart className="h-6 w-6" />
              {cartItemsCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-indigo-600 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                  {cartItemsCount}
                </span>
              )}
            </button>

            {/* Cart Dropdown */}
            {showCart && <CartDropdown cartProps={cartProps} />}
          </div>
        </div>
      </div>
    </header>
  );
}
