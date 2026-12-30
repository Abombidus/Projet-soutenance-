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

        <a href="#explore-menu">
          <button className="btn cursive">View Menu</button>
        </a>
      </div>
    </header>
  );
};

export default Header;
