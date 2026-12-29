import "./index.scss";

// In Component Folder
import Navbar from "./components/navbar/Navbar";
import Footer from "./components/footer/Footer";

// In Pages Folder
import Home from "./pages/home/Home";
import Cart from "./pages/cart/Cart";
import PlaceOrder from "./pages/placerOrder/PlaceOrder";

import { Routes, Route } from "react-router-dom";
import { useState } from "react";
import Login from "./components/login/Login";

function App() {
  const [login, setLogin] = useState(false);
  return (
    <>
      {login ? <Login setLogin={setLogin} /> : <></>}
      <div className="app">
        <Navbar setLogin={setLogin} />

        <Routes>
          <Route index path="/" element={<Home />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/order" element={<PlaceOrder />} />
        </Routes>
      </div>
      <Footer />
    </>
  );
}

export default App;
