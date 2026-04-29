import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import { ProtectedRoute } from "./components/ProtectedRoute";
import { Home } from "./pages/Home";
import { Schedule } from "./pages/Schedule";
import { Tickets } from "./pages/Tickets";
import { MapView } from "./pages/Map";
import { Accommodations } from "./pages/Accommodations";
import { Stades } from "./pages/Stades";
import { Profile } from "./pages/Profile";
import { Login } from "./pages/Login";
import { Register } from "./pages/Register";

export const router = createBrowserRouter([
  { path: "/login", Component: Login },
  { path: "/register", Component: Register },
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Home },
      { path: "schedule", Component: Schedule },
      { path: "map", Component: MapView },
      { path: "accommodations", Component: Accommodations },
      { path: "stades", Component: Stades },
      {
        element: <ProtectedRoute />,
        children: [
          { path: "tickets", Component: Tickets },
          { path: "profile", Component: Profile },
        ],
      },
    ],
  },
]);
