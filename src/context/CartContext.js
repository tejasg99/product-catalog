"use client";

import { createContext, useContext, useEffect, useReducer } from "react";
import { cartReducer, initialCart } from "@/lib/cartReducer";
import { loadCart, saveCart } from "@/lib/cartStorage";

const CartContext = createContext(null);

// Shares one cart with every component inside it. It wraps the whole app in
// layout.js, so the cart also survives moving between pages.
export function CartProvider({ children }) {
  const [cart, dispatch] = useReducer(cartReducer, initialCart);

  // Runs once, after the first render. We can't read localStorage earlier:
  // the server has none, so its HTML wouldn't match the browser's first render.
  useEffect(() => {
    dispatch({ type: "load", ...loadCart() });
  }, []);

  // Runs after every change to the cart. Without the isLoaded check, the empty
  // starting cart would overwrite the saved one before it has been read.
  useEffect(() => {
    if (cart.isLoaded) saveCart(cart);
  }, [cart]);

  // Components call these instead of building action objects themselves.
  const value = {
    ...cart,
    addItem: (product) => dispatch({ type: "addItem", product }),
    setQuantity: (id, quantity) =>
      dispatch({ type: "setQuantity", id, quantity }),
    removeItem: (id) => dispatch({ type: "removeItem", id }),
    applyCoupon: (code) => dispatch({ type: "applyCoupon", code }),
    removeCoupon: () => dispatch({ type: "removeCoupon" }),
  };

  return <CartContext value={value}>{children}</CartContext>;
}

// Example: const { items, addItem } = useCart();
export function useCart() {
  const cart = useContext(CartContext);
  if (cart === null) {
    throw new Error("useCart must be used inside <CartProvider>");
  }
  return cart;
}
