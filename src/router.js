import Home from "./pages/home";
import Plants from "./pages/plants";
import Flowers from "./pages/flowers";
import Blog from "./pages/blog";
import Shop from "./pages/shop";

const routes = {
  home: Home,
  plants: Plants,
  flowers: Flowers,
  blog: Blog,
  shop: Shop,
};

export function loadPage(page) {
  const app = document.querySelector("#page-content");

  if (routes[page]) {
    app.innerHTML = routes[page]();
  } else {
    app.innerHTML = "<h1 class='text-center text-4xl py-20'>Page Not Found</h1>";
  }
}