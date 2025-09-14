// src/CartContext.jsx
import React, { createContext, useContext, useState, useEffect } from "react";
import { ToastContainer, toast } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';

const CartContext = createContext();

export function CartProvider({ children }) {
  // Load cart from localStorage (safely)
  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem("cart");
      return saved ? JSON.parse(saved) : [];
    } catch (err) {
      console.error("Error parsing cart from localStorage:", err);
      return [];
    }
  });

  // Persist cart to localStorage
  useEffect(() => {
    try {
      localStorage.setItem("cart", JSON.stringify(cart));
    } catch (err) {
      console.error("Error saving cart to localStorage:", err);
    }
  }, [cart]);

  // Toast default options
  const toastOptions = {
    position: "top-right",
    autoClose: 1800,
    hideProgressBar: false,
    pauseOnHover: true,
    draggable: true,
    theme: "colored",
  };

  const addToCart = (item) => {
    setCart((prevCart) => {
      const existing = prevCart.find((c) => c.id === item.id);
      if (existing) {
        const updated = prevCart.map((c) =>
          c.id === item.id ? { ...c, quantity: c.quantity + 1 } : c
        );
        toast.success(`${item.name || item.title || "Item"} quantity increased`, toastOptions);
        return updated;
      } else {
        const updated = [...prevCart, { ...item, quantity: 1 }];
        toast.success(`${item.name || item.title || "Item"} added to cart`, toastOptions);
        return updated;
      }
    });
  };

  const removeFromCart = (id) => {
    setCart((prevCart) => {
      const removedItem = prevCart.find((i) => i.id === id);
      const updated = prevCart.filter((i) => i.id !== id);
      if (removedItem) toast.info(`${removedItem.name || removedItem.title || "Item"} removed`, toastOptions);
      return updated;
    });
  };

  const increaseQuantity = (id) => {
    setCart((prevCart) => {
      const updated = prevCart.map((i) => (i.id === id ? { ...i, quantity: i.quantity + 1 } : i));
      const changed = prevCart.find(i => i.id === id);
      if (changed) toast.success(`${changed.name || changed.title || "Item"} +1`, toastOptions);
      return updated;
    });
  };

  const decreaseQuantity = (id) => {
    setCart((prevCart) => {
      const target = prevCart.find(i => i.id === id);
      if (!target) return prevCart;

      if (target.quantity <= 1) {
        const updated = prevCart.filter(i => i.id !== id);
        toast.info(`${target.name || target.title || "Item"} removed from cart`, toastOptions);
        return updated;
      } else {
        const updated = prevCart.map((i) => (i.id === id ? { ...i, quantity: i.quantity - 1 } : i));
        toast.info(`${target.name || target.title || "Item"} -1`, toastOptions);
        return updated;
      }
    });
  };

  const clearCart = () => {
    setCart([]);
    localStorage.removeItem("cart");
    toast.info("Cart cleared", toastOptions);
  };

  return (
    <>
      {/* If you already have a ToastContainer elsewhere (e.g. App.jsx) remove this one to avoid duplicates */}
      <ToastContainer />
      <CartContext.Provider
        value={{
          cart,
          addToCart,
          removeFromCart,
          increaseQuantity,
          decreaseQuantity,
          clearCart,
        }}
      >
        {children}
      </CartContext.Provider>
    </>
  );
}

export const useCart = () => useContext(CartContext);
