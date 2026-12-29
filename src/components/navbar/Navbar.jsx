import { AppContext } from "@/context/AppContext";
import "./navbar.scss";

import { assets } from "@/assets/frontend_assets/assets";
import { MenuIcon, X } from "lucide-react";
import { useContext, useState } from "react";
import { Link } from "react-router-dom";

function Navbar({ setLogin }) {
  const [menu, setMenu] = useState("home");
  const [open, setOpen] = useState(false);
  const { getTotal } = useContext(AppContext);
  return (
    <>
      <nav className="navbar">
        <Link to="/">
          {" "}
          <img className="logo" src={assets.logo} alt="Restaurant Logo" />
        </Link>
        <ul className="navbar-menu">
          <li
            className={menu === "home" ? "active" : ""}
            onClick={() => {
              setMenu("home");
            }}
          >
            <Link to="/">Home</Link>
          </li>
          <li
            className={menu === "menu" ? "active" : ""}
            onClick={() => {
              setMenu("menu");
            }}
          >
            <a href="#explore-menu">Menu</a>
          </li>
          <li
            className={menu === "mobile-app" ? "active" : ""}
            onClick={() => {
              setMenu("mobile-app");
            }}
          >
            <a href="#app-download">Mobile-app</a>
          </li>
          <li
            className={menu === "contact us" ? "active" : ""}
            onClick={() => {
              setMenu("contact us");
            }}
          >
            <a href="#footer">Contact us</a>
          </li>
        </ul>

        <div className="navbar-right">
          <img src={assets.search_icon} alt="Search icon" />

          <div className="navbar-search-icon">
            <Link to="/cart">
              <img src={assets.basket_icon} alt="Basket icon" />
            </Link>
            <div className={getTotal() ? "dot" : ""}></div>
          </div>

          <button
            onClick={() => {
              setLogin(true);
            }}
          >
            sign in
          </button>
          <button
            onClick={() => {
              setOpen(!open);
            }}
            className="hamburger-menu cursive "
          >
            {open ? <X /> : <MenuIcon />}
          </button>

          {open && (
            <ul className="h-menu">
              <li
                className={menu === "home" ? "active" : ""}
                onClick={() => {
                  setMenu("home");
                }}
              >
                <Link to="/">Home</Link>
              </li>
              <li
                className={menu === "menu" ? "active" : ""}
                onClick={() => {
                  setMenu("menu");
                }}
              >
                <a href="#explore-menu">Menu</a>
              </li>
              <li
                className={menu === "mobile-app" ? "active" : ""}
                onClick={() => {
                  setMenu("mobile-app");
                }}
              >
                <a href="#app-download">Mobile-app</a>
              </li>
              <li
                className={menu === "contact us" ? "active" : ""}
                onClick={() => {
                  setMenu("contact us");
                }}
              >
                <a href="#footer">Contact us</a>
              </li>
            </ul>
          )}
        </div>
      </nav>
    </>
  );
}

export default Navbar;
