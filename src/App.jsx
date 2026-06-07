import { createBrowserRouter, Navigate, RouterProvider } from "react-router-dom";
import Content from "./Components/Content";
import Plans from "./Components/Plans";
import Layout from "./Layout";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <Content /> },
      { path: "plans", element: <Plans /> },
      { path: "*", element: <Navigate to="/" replace /> },
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
