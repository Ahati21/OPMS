import "./App.css";
import { createBrowserRouter, RouterProvider } from "react-router";
import Root from "./components/Root";
import Login from "./pages/Login";
import Register from "./pages/Register";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Root />,
  },
  {
    path: "/admin/dashboard",
    element: <h1>admin dashboard</h1>,
  },
  {
    path: "/pharmacist/dashboard",
    element: <h1>pharmacist dashboard</h1>,
  },
  {
    path: "/user/dashboard",
    element: <h1>user dashboard</h1>,
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/register",
    element: <Register />,
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
