import HomeTemplate from "./../pages/HomeTemplate";
import Home from "./../pages/HomeTemplate/Home";
import About from "./../pages/HomeTemplate/About";
import ListMovie from "./../pages/HomeTemplate/ListMovie";
import Hooks from "../pages/HomeTemplate/Hooks";
import DetailMovie from "../pages/HomeTemplate/DetailMovie";

import AdminTemplate from "./../pages/AdminTemplate";
import Dashboard from "./../pages/AdminTemplate/Dashboard";
import AddUser from "./../pages/AdminTemplate/AddUser";
import Auth from "../pages/AdminTemplate/Auth";
import PageNotFound from "./../pages/PageNotFound";
import { Route } from "react-router-dom";
import { lazy } from "react";

const routes = [
  {
    path: "",
    element: lazy(() => import("./../pages/HomeTemplate")),
    nested: [
      {
        path: "",
        element: lazy(() => import("./../pages/HomeTemplate/Home")),
      },
      {
        path: "about",
        element: lazy(() => import("./../pages/HomeTemplate/About")),
      },
      {
        path: "list-movie",
        element: lazy(() => import("./../pages/HomeTemplate/ListMovie")),
      },
      {
        path: "hooks",
        element: lazy(() => import("../pages/HomeTemplate/Hooks")),
      },
      {
        path: "detail-movie/:id",
        element: lazy(() => import("../pages/HomeTemplate/DetailMovie")),
      },
    ],
  },
  {
    path: "admin",
    element: AdminTemplate,
    nested: [
      {
        path: "dashboard",
        element: Dashboard,
      },
      {
        path: "add-user",
        element: AddUser,
      },
    ],
  },
  {
    path: "*",
    element: PageNotFound,
  },
  {
    path: "auth",
    element: Auth,
  },
];

const renderRoutes = () => {
  return routes.map((route) => {
    if (route.nested) {
      return (
        <Route key={route.path} path={route.path} element={<route.element />}>
          {route.nested.map((nestRoute) => (
            <Route
              key={nestRoute.path}
              path={nestRoute.path}
              element={<nestRoute.element />}
            />
          ))}
        </Route>
      );
    } else {
      return (
        <Route key={route.path} path={route.path} element={<route.element />} />
      );
    }
  });
};

export const renderNavbarHome = () => {};

export default renderRoutes;
