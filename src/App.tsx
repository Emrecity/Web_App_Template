import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Dashboard from "./pages/dashboard/Dashboard";
import Home from "./pages/Home";
import Order from "./pages/dashboard/order/Order";
import { routes } from "./utils/routes";
import Login from "./pages/auth/Login";
import ResetPassword from "./pages/auth/ResetPassword";
import ForgetPassword from "./pages/auth/ForgetPassword";
import DynamicOrder from "./pages/dashboard/order/DynamicOrder";
import BranchSelect from "./pages/auth/BranchSelect";

const router = createBrowserRouter([
  {
    path: routes.home,
    element: <Home />,
    index: true,
  },
  {
    path: routes.auth,
    children: [
      { path: routes.login, element: <Login /> },
      { path: routes.branch, element: <BranchSelect /> },
      { path: routes.forget_password, element: <ForgetPassword /> },
      { path: routes.reset_password, element: <ResetPassword /> },
    ],
  },
  {
    path: routes.dashboard,
    element: <Dashboard />,
    children: [
      { path: routes.order, element: <Order /> },
      { path: routes.dynamic_order, element: <DynamicOrder /> },
      { path: routes.customer },
      { path: routes.company_branch },
      { path: routes.dynamic_customer },
      { path: routes.employee },
      { path: routes.message },
    ],
  },
]);

function App() {
  return (
    <>
      <RouterProvider router={router} />
    </>
  );
}

export default App;
