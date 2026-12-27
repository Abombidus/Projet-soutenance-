import "./home.scss";

import Header from "@/components/header/Header";
import ExploreMenu from "@/components/explore_menu/ExploreMenu";
import FoodDisplay from "@/components/food_display/FoodDisplay";

import { useState } from "react";

function Home() {
  const [category, setCategory] = useState("all");
  return (
    <div>
      <Header />
      <ExploreMenu category={category} setCategory={setCategory} />
      <FoodDisplay category={category} />
    </div>
  );
}

export default Home;
