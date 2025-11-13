import { Link, NavLink } from "react-router-dom"; 
import { GoHomeFill } from "react-icons/go";
import { IoLogIn, IoLogOut } from "react-icons/io5";
import { FaGear, FaUser } from "react-icons/fa6";
import { ImBoxAdd } from "react-icons/im";
import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../context/AuthContext";

const NavBar = () => {
  const { user, signOutUser } = useContext(AuthContext);
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");

  useEffect(() => {
    const html = document.querySelector("html");
    html.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  const handleTheme = (checked) => {
    setTheme(checked ? "dark" : "light");
  };

  return (
    <div className="navbar py-2 shadow-sm rounded-full glass-card max-w-7xl mx-auto px-4">
      
      
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} className="btn btn-ghost md:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" />
            </svg>
          </div>
          <ul tabIndex="-1" className="menu menu-sm dropdown-content bg-base-100 rounded-box mt-3 w-52 p-2 shadow">
            <li>
              <NavLink to={"/"}><GoHomeFill /> Home</NavLink>
            </li>
            <li>
              <NavLink to={"/all-crops"}>All Crops</NavLink>
            </li>
            {user ? (
              <>
                <li>
                  <NavLink to={"/add-crop"}><ImBoxAdd /> Add Crop</NavLink>
                </li>
                <li>
                  <NavLink to={"/my-posts"}>My Posts</NavLink>
                </li>
                <li>
                  <NavLink to={"/my-interests"}>My Interests</NavLink>
                </li>
              </>
            ) : (
              <>
             

                <li><NavLink to={"/auth/login"}>Login</NavLink></li>
                <li><NavLink to={"/auth/register"}>Register</NavLink></li>
              </>
            )}
          </ul>
        </div>

       
        <Link to={"/"} className="flex items-center gap-2">
          <img src="https://i.ibb.co/5XR8y69p/logo-4.jpg" alt="KrishiLink Logo" className="w-10 h-10 rounded-full" />
          <span className="text-xl font-bold text-green-700">KrishiLink</span>
        </Link>
      </div>

    
      <div className="navbar-center hidden md:flex">
        <ul className="menu menu-horizontal px-1 gap-6">
          <li><NavLink to={"/"}><GoHomeFill /> Home</NavLink></li>
          <li><NavLink to={"/all-crops"}>All Crops</NavLink></li>
          {/* <li><NavLink to={"/add-crop"}> Add Crop</NavLink></li> */}
          <li><NavLink to={"plant-decor"}> Plant Decor</NavLink></li>
          {user && (
            <>
              <li><NavLink to={"/add-crop"}><ImBoxAdd /> Add Crop</NavLink></li>
              <li><NavLink to={"/my-posts"}>My Posts</NavLink></li>
              <li><NavLink to={"/my-interests"}>My Interests</NavLink></li>
            </>
          )}
        </ul>
      </div>

   
      <div className="navbar-end gap-3">
        {user ? (
          <div className="dropdown dropdown-end">
            <div tabIndex={0} className="btn btn-ghost btn-circle avatar">
              <div className="w-10 rounded-full border-2 border-gray-300">
                <img
                  alt="User Avatar"
                  src={user.photoURL || "https://i.ibb.co/5XR8y69p/logo-4.jpg"}
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
            <ul className="menu menu-sm dropdown-content bg-base-100 rounded-box mt-3 w-52 p-2 shadow">
              <li className="text-sm font-bold">{user.displayName}</li>
              <li className="text-xs mb-3">{user.email}</li>
              <li><Link to={"/profile"}><FaUser /> Profile</Link></li>
              <li className="flex items-center justify-between px-2">
                <span><FaGear /> Theme</span>
                <input
                  type="checkbox"
                  defaultChecked={theme === "dark"}
                  onChange={(e) => handleTheme(e.target.checked)}
                  className="toggle"
                />
              </li>
              <li>
                <button
                  onClick={signOutUser}
                  className="btn btn-xs w-full bg-gradient-to-r from-pink-500 to-red-500 text-white"
                >
                  <IoLogOut /> Logout
                </button>
              </li>
            </ul>
          </div>
        ) : (
          <Link
            to={"auth/login"}
            className="btn rounded-full bg-gradient-to-r from-pink-500 to-red-500 text-white"
          >
            <IoLogIn /> Login
          </Link>
        )}
      </div>
    </div>
  );
};

export default NavBar;
