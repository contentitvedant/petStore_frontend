// src/routes.js
import { createBrowserRouter } from "react-router-dom";
import App from "../App"
import Login from "../component/login/Login"
import Home from "../component/home/Home";

import Register from "../component/Register/Register"
import PetList from "../component/PetList/PetList";
export const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    // errorElement: <NotFound />,
    children: [
      { index: true, element: <Home /> },             
      { path: "register", element: <Register/> },
       { path: "login", element: <Login/> },   
       {path: "petlist",element: <PetList/>}
    ],
  },
]);
