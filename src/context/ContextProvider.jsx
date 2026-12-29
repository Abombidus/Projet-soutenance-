import { useState } from "react";
import { AppContext } from "./AppContext";
import { food_list } from "@/assets/frontend_assets/assets";

const ContextProvider = (props) => {
  const [cartItem, setCartItem] = useState({});

  const addToCart = (itemId) => {
    if (!cartItem[itemId]) {
      setCartItem((prev) => ({ ...prev, [itemId]: 1 }));
    } else {
      setCartItem((prev) => ({ ...prev, [itemId]: prev[itemId] + 1 }));
    }
  };

  const removeFromCart = (itemId) => {
    setCartItem((prev) => ({ ...prev, [itemId]: prev[itemId] - 1 }));
  };

  const getTotal = () => {
    let totalAmount = 0;

    for (const item in cartItem) {
      if (cartItem[item] > 0) {
        let itemInfo = food_list.find((product) => {
          return product.id === item;
        });
        totalAmount += itemInfo.price * cartItem[item];
      }
    }

    return totalAmount;
  };

  const contextValue = {
    food_list,
    getTotal,
    cartItem,
    setCartItem,
    addToCart,
    removeFromCart,
  };

  return (
    <AppContext.Provider value={contextValue}>
      {props.children}
    </AppContext.Provider>
  );
};

export default ContextProvider;
