import { createBrowserRouter } from "react-router-dom";

import Home from "../pages/Home";
import AllCrops from "../pages/AllCrops";
import Profile from "../pages/Profile";
import Login from "../pages/Login";
import Register from "../pages/Register";
import PrivateRoute from "./PrivateRoute";
import AddCrop from "../pages/AddCrop";
import CropDetails from "../pages/CropDetails";
import MyInterests from "../pages/MyInterests";
// import UpdateCrop from "../pages/UpdateCrop"; 
import MainLayout from "../layout/Mainlayout";
import BlogDetail from "../pages/BlogDetail";
import PlantDecor from "../pages/PlantDecor";
import MyPosts from "../pages/MyPosts";
const API_URL = import.meta.env.VITE_API_URL || "https://krishilink-server.vercel.app";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        path: "/",
        element: <Home />,
        loader: () => fetch(`${API_URL}/crops`),
      },
      {
        path: "/all-crops",
        element: <AllCrops />,
        loader: () => fetch(`${API_URL}/crops`), 
      },
      {
        path: "/profile",
        element: (
          <PrivateRoute>
            <Profile />
          </PrivateRoute>
        ),
      },
      {
        path: "/add-crop",
        element: (
          
            < AddCrop />
            // user={user}
          
        ),
      },
      {
        path: "/plant-decor",
        element: <PlantDecor />,
        loader: () => fetch(`${API_URL}/decor`),
      },
      { 
        path: "/my-posts", 
        element: <PrivateRoute>
          <MyPosts />
          </PrivateRoute> },
      {
      path: "/crop-details/:id",
      element:
      (<PrivateRoute> 
        <CropDetails />
      </PrivateRoute>), 
    
      }
      ,
      {
      path: "blog/:blogId",
      element: <BlogDetail />,
      },
      {
        path: "/my-interests",
        element: (
          <PrivateRoute>
            <MyInterests />
          </PrivateRoute>
        ),
      },
      {
        path: "/update-crop/:id",
        element: (
          <PrivateRoute>
            {/* <UpdateCrop /> */}
          </PrivateRoute>
        ),
        loader: ({ params }) =>
          fetch(`https://krishilink-server.vercel.app/crops/${params.id}`),
      },
      {
        path: "/auth/login",
        element: <Login />,
      },
      {
        path: "/auth/register",
        element: <Register />,
      },
    ],
  },
]);
