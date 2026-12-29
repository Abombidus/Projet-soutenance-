import { assets } from "@/assets/frontend_assets/assets";
import "./foodItem.scss";
import { useContext } from "react";
import { AppContext } from "@/context/AppContext";

function FoodItem({ id, name, price, description, image }) {
  const { cartItem, addToCart, removeFromCart } = useContext(AppContext);

  return (
    <div className="food-item">
      <div className="food-item-img-container">
        <img src={image} alt="" />

        {!cartItem[id] ? (
          <img
            className="add"
            onClick={() => {
              addToCart(id);
            }}
            src={assets.add_icon_white}
            alt="Add button"
          />
        ) : (
          <div className="food-item-counter">
            <img
              className="decrement"
              onClick={() => {
                removeFromCart(id);
              }}
              src={assets.remove_icon_red}
              alt="Decrease count button"
            />
            <p>{cartItem[id]}</p>
            <img
              className="increment"
              onClick={() => {
                addToCart(id);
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
