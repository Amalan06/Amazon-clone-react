import React from "react";
import "./Login.css";
import { Link } from "react-router-dom";

function Login() {
  const goToAmazon = () => {
    window.location.href = "https://www.amazon.ca/";
  };

  return (
    <div className="login">
      <Link to="/">
        <img
          className="login__logo"
          src="https://pngimg.com/uploads/amazon/amazon_PNG11.png"
          alt="Amazon logo"
        />
      </Link>

      <div className="login__container">
        <h1>Sign in</h1>

        <form>
          <h5>Email or mobile phone number</h5>
          <input type="email" placeholder="Demo only" />

          <h5>Password</h5>
          <input type="password" placeholder="Demo only" />

          <button type="button" className="login__signInButton">
            Demo Sign In
          </button>
        </form>

        <p>
          This is a React practice project and not a real shopping website. Do
          not enter real Amazon passwords here.
        </p>

        <button onClick={goToAmazon} className="login__registerButton">
          Continue to real Amazon
        </button>
      </div>
    </div>
  );
}

export default Login;