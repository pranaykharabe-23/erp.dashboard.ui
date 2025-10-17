import HomePage from "@/pages/HomePage";
import { LoginForm } from "@/pages/LoginForm";
import { createBrowserRouter, Outlet } from "react-router-dom";
import { PATH } from "./constantPath";
import HomePageContent from "@/components/homePage/HomePageContent";

export const routes = createBrowserRouter([
  {
    path: PATH.ROOT,
    element: <Outlet />,
    children: [
      {
        path: PATH.AUTH,
        element: <Outlet />,
        children: [
          {
            path: PATH.LOGIN,
            element: <LoginForm />,
          },
        ],
      },
      {
        path: PATH.HOME,
        element: <HomePage />,
        children: [
          {
            path: PATH.HOME,
            element: <HomePageContent />,
          },
        ],
      },
    ],
  },
]);
