import { useContext } from "react";
import "./cart.scss";
import { AppContext } from "@/context/AppContext";
import { useNavigate } from "react-router-dom";

const Cart = () => {
  const navigate = useNavigate();

  const { cartItem, food_list, removeFromCart, getTotal } =
    useContext(AppContext);
  return (
    <div className="cart">
      <div className="cart-item">
        <div className="cart-item-title">
          <p>Items</p>
          <p>Title</p>
          <p>Price</p>
          <p>Quantity</p>
          <p>Total</p>
          <p>Remove</p>
        </div>
        <br />
        <hr />

        {food_list.map(({ image, id, price, name }) => {
          if (cartItem[id] > 0) {
            return (
              <div>
                <div className="cart-item-title cart-item-item">
                  <img src={image} alt="" />
                  <p>{name}</p>
                  <p>
                    <item className="price">{price} FCFA</item>
                  </p>
                  <p>{cartItem[id]}</p>
                  <p>{price * cartItem[id]} FCFA</p>
                  <p
                    className="cross"
                    onClick={() => {
                      removeFromCart(id);
                    }}
                  >
                    ❌
                  </p>
                </div>
                <hr />
              </div>
            );
          }
        })}
      </div>

      <div className="cart-bottom">
        <div className="cart-total">
          <h2>Cart Total</h2>
          <div>
            <div className="cart-total-details">
              <p>Subtotal</p>
              <p>{getTotal()} FCFA</p>
            </div>
            <hr />
            <div className="cart-total-details">
              <p>Delivery fee</p>
              <p>{getTotal() === 0 ? 0 : 100}FCFA</p>
            </div>
            <hr />
            <div className="cart-total-details">
              <b>Total</b>
              <b>{getTotal() === 0 ? 0 : getTotal() + 100} FCFA</b>
            </div>
          </div>
          <button onClick={() => navigate("/order")}>
            PROCEED TO CHECKOUT
          </button>
        </div>

        <div className="cart-promo-code">
          <div>
            <p>If you have a promo code enter here</p>
            <div className="cart-promo-code-input">
              <input type="text" placeholder="PROMO CODE " />
              <button>Submit</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
