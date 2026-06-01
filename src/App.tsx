import { useState } from "react";

import Navbar from "./components/Navbar/Navbar";
import HeroSection from "./components/Hero/Hero";
import CartSection from "./components/Cart/CartSection";

import {
  type Product,
  type CartItem,
} from "./constant/HeroLink";

export default function App() {
  const [cart, setCart] = useState<CartItem[]>([]);

  // Add product to cart
  const addToCart = (product: Product) => {
    const newCart = [...cart];

    const existingItem = newCart.find(
      (item) => item.id === product.id
    );

    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      newCart.push({
        ...product,
        quantity: 1,
      });
    }

    setCart(newCart);
  };

  // Remove product from cart
  const removeFromCart = (id: number) => {
    const newCart = [...cart];

    const existingItem = newCart.find(
      (item) => item.id === id
    );

    if (!existingItem) return;

    existingItem.quantity -= 1;

    const updatedCart = newCart.filter(
      (item) => item.quantity > 0
    );

    setCart(updatedCart);
  };

  // Calculate total items
  let cartCount = 0;

  for (let i = 0; i < cart.length; i++) {
    cartCount += cart[i].quantity;
  }

  // Calculate total price
  let cartTotal = 0;

  for (let i = 0; i < cart.length; i++) {
    cartTotal += cart[i].price * cart[i].quantity;
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar
        cartCount={cartCount}
        cartTotal={cartTotal}
      />

      <HeroSection
        onAddToCart={addToCart}
      />

      <CartSection
        cart={cart}
        onAddToCart={addToCart}
        onRemoveFromCart={removeFromCart}
      />
    </div>
  );
}