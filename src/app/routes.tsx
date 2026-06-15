import { createBrowserRouter } from "react-router";
import { Root } from "./components/Root";
import { Splash } from "./components/Splash";
import { Home } from "./components/Home";
import { Detection } from "./components/Detection";
import { History } from "./components/History";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: Splash },
      { path: "home", Component: Home },
      { path: "detection", Component: Detection },
      { path: "history", Component: History },
    ],
  },
]);
