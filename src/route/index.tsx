import HomePage from "@/pages/HomePage";
import { LoginForm } from "@/pages/LoginForm";
import { createBrowserRouter, Outlet } from "react-router-dom";
import { PATH } from "./constantPath";
import HomePageContent from "@/components/homePage/HomePageContent";
import AuthGuard from "@/lib/AuthGuard";
import RootLayout from "@/layout/RootLayout";

export const routes = createBrowserRouter([
  {
    path: PATH.ROOT,
    element: (<AuthGuard> <RootLayout/> </AuthGuard>),
    children: [
      {
        path: PATH.ROOT,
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
]);



export default routes;

