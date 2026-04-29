import React from "react";
import "./Home.css";
import Product from "../components/Product";

function Home() {
  return (
    <div className="home">
      <div className="home__disclaimer">
        Educational React demo only. This project is not affiliated with Amazon,
        does not collect login information, and does not process real purchases.
      </div>

      <div className="home__container">
        <section className="home__hero">
          <div className="home__heroText">
            <p>React Storefront Demo</p>
            <h1>Responsive ecommerce interface built with React.</h1>
            <span>
              A personal frontend project showcasing reusable components,
              routing, cart state, and dynamic subtotal calculation.
            </span>
          </div>
        </section>

        <div className="home__row">
          <Product
            id="1"
            title="Wireless Earbuds with Noise Cancellation"
            price={249.99}
            rating={5}
            image="https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?auto=format&fit=crop&w=600&q=80"
          />

          <Product
            id="2"
            title="Mechanical Gaming Keyboard with RGB Backlighting"
            price={89.99}
            rating={4}
            image="https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?auto=format&fit=crop&w=600&q=80"
          />
        </div>

        <div className="home__row">
          <Product
            id="3"
            title="Smart Watch Fitness Tracker with Heart Rate Monitor"
            price={129.99}
            rating={4}
            image="https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80"
          />

          <Product
            id="4"
            title="Modern Desk Lamp with Wireless Charging Base"
            price={54.99}
            rating={5}
            image="https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=600&q=80"
          />

          <Product
            id="5"
            title="Premium Backpack for School, Work, and Travel"
            price={74.99}
            rating={4}
            image="https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=600&q=80"
          />
        </div>

        <div className="home__row">
          <Product
            id="6"
            title="Ultra HD 4K Smart TV with Streaming Apps Built In"
            price={599.99}
            rating={5}
            image="https://images.unsplash.com/photo-1593305841991-05c297ba4575?auto=format&fit=crop&w=900&q=80"
          />
        </div>
      </div>
    </div>
  );
}

export default Home;