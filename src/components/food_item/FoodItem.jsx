import { assets } from "@/assets/frontend_assets/assets";
import "./foodItem.scss";
import { useState } from "react";

function FoodItem({ name, price, description, image }) {
  const [itemCount, setItemCount] = useState(0);
  return (
    <div className="food-item">
      <div className="food-item-img-container">
        <img src={image} alt="" />

        {!itemCount ? (
          <img
            className="add"
            onClick={() => {
              setItemCount((prev) => prev + 1);
            }}
            src={assets.add_icon_white}
            alt="Add button"
          />
        ) : (
          <div className="food-item-counter">
            <img
              className="decrement"
              onClick={() => {
                setItemCount((prev) => prev - 1);
              }}
              src={assets.remove_icon_red}
              alt="Decrease count button"
            />
            <p>{itemCount}</p>
            <img
              className="increment"
              onClick={() => {
                setItemCount((prev) => prev + 1);
              }}
              src={assets.add_icon_green}
              alt="Increase count button"
            />
          </div>
        )}
      </div>

      <div className="food-item-info">
        <div className="food-item-name-rating">
          <p>{name}</p>
          <img src={assets.rating_starts} alt="Rating starts" />
        </div>
        <p className="food-item-desc">{description}</p>
        <p className="food-item-price">{price} FCFA </p>
      </div>
    </div>
  );
}

export default FoodItem;
