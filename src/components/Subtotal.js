import React from "react";
import "./Subtotal.css";
import { useStateValue } from "../context/StateProvider";
import { getBasketTotal } from "../context/reducer";

function Subtotal() {
  const [{ basket }] = useStateValue();

  const total = getBasketTotal(basket).toFixed(2);

  return (
    <div className="subtotal">
      <p>
        Subtotal ({basket.length} items): <strong>${total}</strong>
      </p>

      <small className="subtotal__gift">
        <input type="checkbox" /> This order contains a gift
      </small>

      <button disabled={basket.length === 0}>Proceed to Checkout</button>
    </div>
  );
}

export default Subtotal;