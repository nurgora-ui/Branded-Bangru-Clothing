import { createContext, useContext, useEffect, useReducer, useState } from "react";

const initialState = { ids: [] };

function wishlistReducer(state, action) {
  switch (action.type) {
    case "SET_WISHLIST":
      return { ...state, ids: action.payload };
    case "ADD":
      if (state.ids.includes(action.payload)) return state;
      return { ids: [...state.ids, action.payload] };
    case "REMOVE":
      return { ids: state.ids.filter((id) => id !== action.payload) };
    default:
      return state;
  }
}

export const WishlistContext = createContext(null);

export function WishlistProvider({ children }) {
  const [state, dispatch] = useReducer(wishlistReducer, initialState);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("bb_wishlist");
    if (saved) {
      try {
        dispatch({ type: "SET_WISHLIST", payload: JSON.parse(saved) });
      } catch (e) {}
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    localStorage.setItem("bb_wishlist", JSON.stringify(state.ids));
  }, [state, loaded]);

  const toggle = (id) => {
    if (state.ids.includes(id)) dispatch({ type: "REMOVE", payload: id });
    else dispatch({ type: "ADD", payload: id });
  };

  const isInWishlist = (id) => state.ids.includes(id);

  return (
    <WishlistContext.Provider value={{ ids: state.ids, toggle, isInWishlist }}>
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const context = useContext(WishlistContext);
  if (!context) throw new Error("useWishlist must be used within a WishlistProvider");
  return context;
}
