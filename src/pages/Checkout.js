import React from "react";
import "./Checkout.css";
import CheckoutProduct from "../components/CheckoutProduct";
import Subtotal from "../components/Subtotal";
import { useStateValue } from "../context/StateProvider";

function Checkout() {
  const [{ basket }] = useStateValue();

  return (
    <div className="checkout">
      <div className="checkout__left">
        <div className="checkout__banner">
          <h2>Shopping Basket</h2>
          <p>
            {basket.length === 0
              ? "Your basket is empty. Add products from the homepage."
              : "Review your selected items before checkout."}
          </p>
        </div>

        {basket.map((item, index) => (
          <CheckoutProduct
            key={`${item.id}-${index}`}
            id={item.id}
            image={item.image}
            title={item.title}
            price={item.price}
            rating={item.rating}
          />
        ))}
      </div>

      <div className="checkout__right">
        <Subtotal />
      </div>
    </div>
  );
}

export default Checkout;