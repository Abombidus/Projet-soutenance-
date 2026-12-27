import "./exploreMenu.scss";
import { menu_list } from "@/assets/frontend_assets/assets";

function ExploreMenu({ category, setCategory }) {
  return (
    <div className="explore-menu" id="explore-menu">
      <h1>Explore our menu</h1>
      <p className="explore-menu-p">
        Choose from a diverse featuring a delectable array of dishes.Our mission
        is to satisfy cravings and elevate your dining experience, one delicious
        meal at the time
      </p>

      <div className="explore-menu-list">
        {menu_list.map(({ menu_image, menu_name }, index) => {
          return (
            <div
              onClick={() => {
                setCategory((prev) => (prev === menu_name ? "all" : menu_name));
              }}
              key={index}
              className="explore-menu-list-item"
            >
              <img
                className={category === menu_name ? "active" : ""}
                src={menu_image}
                alt="menu image"
              />
              <p>{menu_name}</p>
            </div>
          );
        })}
      </div>
      <hr />
    </div>
  );
}

export default ExploreMenu;
