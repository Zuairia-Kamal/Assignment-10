import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
import { Toaster } from "react-hot-toast";
import Footer from "../components/Footer";
import React, { createContext, useState } from "react";

export const PostsContext = createContext();

const MainLayout = () => {
  const [posts, setPosts] = useState([]);

  return (
    <PostsContext.Provider value={{ posts, setPosts }}>
      <div>
        <div className="max-w-7xl mx-auto">
          <Navbar />
          <div className="mt-4">
            <Outlet />
          </div>
          <Footer />
        </div>
        <Toaster />
      </div>
    </PostsContext.Provider>
  );
};

export default MainLayout;
