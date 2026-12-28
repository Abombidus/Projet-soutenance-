import "./header.scss";

const Header = () => {
  return (
    <header className="header">
      <div className="header-content">
        <h2>Order your favorite food here</h2>
        <p>
          Choose from a diverse menu featuring a delectable array of dishes
          crafted with the finest ingredient and culinary expertise.Our mission
          is to satisfy your cravings and elevate your dining experience, one
          delicious meal at a time.
        </p>

        <button className="cursive">View Menu</button>
      </div>
    </header>
  );
};

export default Header;
