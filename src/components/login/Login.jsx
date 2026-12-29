import { useState } from "react";
import "./login.scss";
import { assets } from "@/assets/frontend_assets/assets";

function Login({ setLogin }) {
  const [current, setCurrent] = useState("Sign up");
  return (
    <div className="login">
      <form className="login-container">
        <div className="login-title">
          <h2>{current}</h2>
          <img
            src={assets.cross_icon}
            onClick={() => {
              setLogin(false);
            }}
            alt=""
          />
        </div>
        <div className="login-input">
          {current === "Login" ? (
            <></>
          ) : (
            <input type="text" placeholder="Enter Your name" require />
          )}
          <input type="email" placeholder="Enter your email" require />
          <input type="password" placeholder="Enter your password" require />

          <button>{current === "sign up" ? "Create account" : "Login"}</button>
          <div className="login-condition">
            <input type="checkbox" require />
            <p>By continuing, i agree to the terms of use & privacy.</p>
          </div>
          {current === "Login" ? (
            <p>
              Create a new account ?{" "}
              <span
                onClick={() => {
                  setCurrent("Sign up");
                }}
              >
                Click here
              </span>
            </p>
          ) : (
            <p>
              Already have an account?{" "}
              <span
                onClick={() => {
                  setCurrent("Login");
                }}
              >
                Login here
              </span>
            </p>
          )}
        </div>
      </form>
    </div>
  );
}

export default Login;
