import { createContext, useContext, useEffect, useReducer, useState } from "react";

const initialState = {
  items: [],
  subtotal: 0,
  itemCount: 0,
};

function cartReducer(state, action) {
  switch (action.type) {
    case "SET_CART":
      return { ...state, items: action.payload.items, subtotal: action.payload.subtotal, itemCount: action.payload.itemCount };
    case "ADD_ITEM": {
      const exists = state.items.find((i) => i.id === action.payload.id && i.size === action.payload.size && i.color === action.payload.color);
      let items;
      if (exists) {
        items = state.items.map((i) =>
          i.id === action.payload.id && i.size === action.payload.size && i.color === action.payload.color
            ? { ...i, quantity: i.quantity + action.payload.quantity }
            : i
        );
      } else {
        items = [...state.items, { ...action.payload }];
      }
      const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
      const itemCount = items.reduce((sum, i) => sum + i.quantity, 0);
      return { ...state, items, subtotal, itemCount };
    }
    case "REMOVE_ITEM": {
      const items = state.items.filter((i) => !(i.id === action.payload.id && i.size === action.payload.size && i.color === action.payload.color));
      const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
      const itemCount = items.reduce((sum, i) => sum + i.quantity, 0);
      return { ...state, items, subtotal, itemCount };
    }
    case "UPDATE_QUANTITY": {
      const { id, size, color, quantity } = action.payload;
      const items = state.items.map((i) =>
        i.id === id && i.size === size && i.color === color ? { ...i, quantity: Math.max(1, quantity) } : i
      );
      const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
      const itemCount = items.reduce((sum, i) => sum + i.quantity, 0);
      return { ...state, items, subtotal, itemCount };
    }
    case "CLEAR_CART":
      return initialState;
    default:
      return state;
  }
}

export const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, initialState);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("bb_cart");
    if (saved) {
      try {
        dispatch({ type: "SET_CART", payload: JSON.parse(saved) });
      } catch (e) {
        // ignore malformed cart
      }
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    localStorage.setItem("bb_cart", JSON.stringify({ items: state.items, subtotal: state.subtotal, itemCount: state.itemCount }));
  }, [state, loaded]);

  const addToCart = (product) => {
    dispatch({
      type: "ADD_ITEM",
      payload: {
        id: product.id,
        name: product.name,
        price: product.price,
        size: product.selectedSize || "M",
        color: product.selectedColor || (product.colors?.[0] || "Black"),
        quantity: product.quantity || 1,
      },
    });
  };

  const removeFromCart = (id, size, color) => {
    dispatch({ type: "REMOVE_ITEM", payload: { id, size, color } });
  };

  const updateQuantity = (id, size, color, quantity) => {
    dispatch({ type: "UPDATE_QUANTITY", payload: { id, size, color, quantity } });
  };

  const clearCart = () => dispatch({ type: "CLEAR_CART" });

  return (
    <CartContext.Provider value={{ ...state, addToCart, removeFromCart, updateQuantity, clearCart }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within a CartProvider");
  return context;
}
