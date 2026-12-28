import { AppContext } from "@/context/AppContext";

import FoodItem from "../food_item/FoodItem";
import { useContext } from "react";

import "./foodDisplay.scss";

function FoodDisplay({ category }) {
  const { food_list } = useContext(AppContext);

  return (
    <div className="food-display" id="food-display">
      <h2>Top dishes near you</h2>

      <div className="food-display-list">
        {food_list.map(
          ({ id, name, price, description, image, categorie }, index) => {
            if (category == "all" || category === categorie) {
              return (
                <FoodItem
                  key={index}
                  id={id}
                  name={name}
                  description={description}
                  price={price}
                  image={image}
                />
              );
            }
          },
        )}
      </div>
    </div>
  );
}

export default FoodDisplay;
