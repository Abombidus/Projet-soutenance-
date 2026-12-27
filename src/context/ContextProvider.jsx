import { AppContext } from "./AppContext";
import { food_list } from "@/assets/frontend_assets/assets";

const ContextProvider = (props) => {
  const contextValue = { food_list };

  return (
    <AppContext.Provider value={contextValue}>
      {props.children}
    </AppContext.Provider>
  );
};

export default ContextProvider;
