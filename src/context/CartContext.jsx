import { useEffect, useReducer } from "react";
import { getNewPrice } from "../utils/price";
import { CART_KEY, CartContext, cartReducer, getSavedCart } from "./cartStore";

function CartProvider({ children }) {
  // L1 => Data
  const [items, dispatch] = useReducer(cartReducer, undefined, getSavedCart);

  // L2 => Effects
  useEffect(() => {
    localStorage.setItem(CART_KEY, JSON.stringify(items));
  }, [items]);

  // L3 => Logic
  const addToCart = (product, quantity = 1) => dispatch({ type: "add", product, quantity });
  const increaseQuantity = (id) => dispatch({ type: "increase", id });
  const decreaseQuantity = (id) => dispatch({ type: "decrease", id });
  const deleteFromCart = (id) => dispatch({ type: "delete", id });
  const clearCart = () => dispatch({ type: "clear" });
  const totalQuantity = items.reduce((total, item) => total + item.quantity, 0);
  const subtotal = items.reduce(
    (total, item) => total + getNewPrice(item.price, item.discountPercentage) * item.quantity,
    0,
  );

  // L4 => View
  const value = {
    items,
    addToCart,
    increaseQuantity,
    decreaseQuantity,
    deleteFromCart,
    clearCart,
    totalQuantity,
    subtotal,
  };
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export default CartProvider;
