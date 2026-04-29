import React from "react";
import "./Login.css";
import { Link } from "react-router-dom";

function Login() {
  return (
    <div className="login">
      <Link to="/" className="login__brandLink">
        React Storefront Demo
      </Link>

      <div className="login__container">
        <h1>Demo Project Information</h1>

        <p>
          This page is part of a personal React ecommerce interface project.
          It is not a real store and does not collect account details,
          passwords, payments, or personal information.
        </p>

        <p>
          The project demonstrates frontend routing, reusable components,
          basket state management, add/remove cart actions, and dynamic subtotal
          calculation.
        </p>

        <Link to="/" className="login__button">
          Return to Demo Storefront
        </Link>

        <a
          className="login__secondaryButton"
          href="https://github.com/Amalan06/Amazon-clone-react"
          target="_blank"
          rel="noreferrer"
        >
          View Source Code
        </a>
      </div>
    </div>
  );
}

export default Login;