import React from "react";
import { createBrowserRouter } from "react-router-dom";

import RootLayout from "./layout/RootLayout";
import Home from "./pages/Home";

// Protected Route
import ProtectedRoute from "./ProtectedRoute";
import ShopAll from "./pages/ShopAll";
import ToteBags from "./pages/ToteBags";
import ShoulderBags from "./pages/ShoulderBags";
import CrossBodyBags from "./pages/CrossBodyBags";
import TopHandleBags from "./pages/TopHandleBags";
import MiniBags from "./pages/MiniBags";
import ShopAllShoes from "./pages/ShopAllShoes";
import Sandal from "./pages/Sandal";
import Boots from "./pages/Boots";
import Login from "./pages/Auth/Login";
import Signup from "./pages/Auth/Signup";
import LookBook from "./components/LookBook";
import Cart from "./pages/Cart";

const router = createBrowserRouter([
  // Public Routes
  {
    path: "/",
    element: <RootLayout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path : "/shopall",
        element : <ShopAll />
      },
      {
        path : "/totebags",
        element : <ToteBags />
      },
      {
        path : "/shoulderbags",
        element : <ShoulderBags />
      },
      {
        path : "/crossbodybags",
        element : <CrossBodyBags />
      },
      {
        path : "/tophandlebags",
        element : <TopHandleBags />
      },
      {
        path : "/minibags",
        element : <MiniBags />
      },
      {
        path : "/shopallshoes",
        element : <ShopAllShoes />
      },
      {
        path : "/sandals",
        element : <Sandal />
      },
      {
        path : "/boots",
        element : <Boots />
      },
      {
        path : "/lookbook",
        element : <LookBook />
      },
      {
        path : "/cart",
        element : <Cart />
      }
    ],
  },

  {
    path: "/login",
    element: <Login />,
  },

  {
    path : "/signup",
    element : <Signup />
  },
]);



export default router;