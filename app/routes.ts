import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
    index("pages/index.tsx"),
    route("home", "all/all.tsx"),
    route("cat", "pages/categoies.tsx"),
    route("fav", "all/favorites.tsx"),
    route("review", "all/review.tsx"),
    route("about", "all/about.tsx"),
    route("thai", "all/thai.tsx"),
    route("japan", "all/japan.tsx"),
    route("europe", "all/europe.tsx"),
    route("bakery", "all/bakery.tsx"),
    route("cleanfood", "all/cleanfood.tsx"),
    route("contact", "all/contact.tsx"),



] satisfies RouteConfig;
