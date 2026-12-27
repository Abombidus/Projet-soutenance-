import "./navbar.scss";

import { assets } from "@/assets/frontend_assets/assets";
import { useState } from "react";

function Navbar() {
  const [menu, setMenu] = useState("home");
  return (
    <nav className="navbar  ">
      <img className="logo" src={assets.logo} alt="Restaurant Logo" />
      <ul className="navbar-menu">
        <li
          className={menu === "home" ? "active" : ""}
          onClick={() => {
            setMenu("home");
          }}
        >
          Home
        </li>
        <li
          className={menu === "menu" ? "active" : ""}
          onClick={() => {
            setMenu("menu");
          }}
        >
          Menu
        </li>
        <li
          className={menu === "mobile-app" ? "active" : ""}
          onClick={() => {
            setMenu("mobile-app");
          }}
        >
          Mobile-app
        </li>
        <li
          className={menu === "contact us" ? "active" : ""}
          onClick={() => {
            setMenu("contact us");
          }}
        >
          Contact us
        </li>
      </ul>

      <div className="navbar-right">
        <img src={assets.search_icon} alt="Search icon" />

        <div className="navbar-search-icon">
          <img src={assets.basket_icon} alt="Basket icon" />
          <div className="dot"></div>
        </div>

        <button>sign in</button>
        <div className="hamburger-menu"></div>
      </div>
    </nav>
  );
}

export default Navbar;
