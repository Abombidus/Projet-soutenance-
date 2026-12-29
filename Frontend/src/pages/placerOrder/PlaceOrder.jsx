import { useContext } from "react";
import "./placeOrder.scss";
import { AppContext } from "@/context/AppContext";

function PlaceOrder() {
  const { getTotal } = useContext(AppContext);
  return (
    <div>
      <form className="place-order">
        <div className="place-order-left">
          <p className="title">Delivery Information</p>
          <div className="multi-fields">
            <input type="text" placeholder="First name" />
            <input type="text" placeholder="Last name" />
          </div>

          <input type="email" placeholder="Email" />

          <div className="multi-fields">
            <input type="text" placeholder="Quarter" />
            <input type="text" placeholder="City" />
          </div>

          <div className="multi-fields">
            <input type="text" placeholder="phone" />
          </div>
        </div>

        <div className="place-order-right">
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
            <button>PROCEED TO PAYMENT</button>
          </div>
        </div>
      </form>
    </div>
  );
}

export default PlaceOrder;
