import React, { useContext, useRef, useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { toast } from "react-toastify";
import { FaEye } from "react-icons/fa";
import { IoEyeOff } from "react-icons/io5";

import Loader from "../components/Loader";
import { AuthContext } from "../context/AuthContext";
import { auth } from "../firebase/firebase.config";
import {
  GoogleAuthProvider,
  GithubAuthProvider,
  signInWithPopup,
} from "firebase/auth";

const googleProvider = new GoogleAuthProvider();
const githubProvider = new GithubAuthProvider();


const Login = () => {
  const [show, setShow] = useState(false);
  const emailRef = useRef(null);

  const {
    signInWithEmailAndPasswordFunc,
    sendPassResetEmailFunc,
    setLoading,
    setUser,
    user,
    loading,
  } = useContext(AuthContext);

  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from || "/";

  
  if (user) navigate("/");

  const handleSignin = (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;

    setLoading(true);
    signInUser(email, password)
  .then((res) => {
    setUser(res.user);
    localStorage.setItem("user", JSON.stringify(res.user)); 
    setLoading(false);
    toast.success("Logged in successfully!");
    navigate(from);
  })
      .catch((e) => {
        setLoading(false);
        toast.error(e.message);
      });
  };

  const handleGoogleSignin = () => {
    signInWithPopup(auth, googleProvider)
      .then((res) => {
        setUser(res.user);
        setLoading(false);
        navigate(from);
        toast.success("Logged in with Google!");
      })
      .catch((e) => toast.error(e.message));
  };

  const handleGithubSignin = () => {
    signInWithPopup(auth, githubProvider)
      .then((res) => {
        setUser(res.user);
        setLoading(false);
        navigate(from);
        toast.success("Logged in with GitHub!");
      })
      .catch((e) => toast.error(e.message));
  };

  const handleForgetPassword = () => {
    const email = emailRef.current.value;
    if (!email) return toast.error("Enter your email first!");
    sendPassResetEmailFunc(email)
      .then(() => toast.success("Check your email to reset password"))
      .catch((e) => toast.error(e.message));
  };

  if (loading) return <Loader message="Logging in..." />;

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-yellow-500 via-green-600 to-purple-600 relative overflow-hidden">
    
      <div className="absolute inset-0">
        <div className="absolute w-72 h-72 bg-purple-400/30 rounded-full blur-xl top-10 left-10 animate-pulse"></div>
        <div className="absolute w-72 h-72 bg-green-400/30 rounded-full blur-xl bottom-10 right-10 animate-pulse"></div>
      </div>

     
        <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-10 p-6 lg:p-8">
         
          <div className="max-w-lg text-center lg:text-left">
            <h1 className="text-5xl font-extrabold text-white font-serif drop-shadow-lg">
              Welcome Back 
            </h1>
            <p className="mt-4 text-lg text-white/80 leading-relaxed font-serif">
              Sign in to explore KrishiLink — connect, collaborate, and grow.
            </p>
          </div>

       
          <div className="w-full max-w-md backdrop-blur-lg bg-white/10 border border-white/20 shadow-2xl rounded-2xl p-8">
            <form onSubmit={handleSignin} className="space-y-5">
              <h2 className="text-2xl font-semibold mb-2 text-center text-white font-serif">
                Login
              </h2>

              <div>
                <label className="block text-sm mb-1 text-white/90">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  ref={emailRef}
                  placeholder="example@email.com"
                  className="input input-bordered w-full bg-white/20 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
              </div>

              <div className="relative">
                <label className="block text-sm mb-1 text-white/90">
                  Password
                </label>
                <input
                  type={show ? "text" : "password"}
                  name="password"
                  placeholder="••••••••"
                  className="input input-bordered w-full bg-white/20 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
                <span
                  onClick={() => setShow(!show)}
                  className="absolute right-[8px] top-[36px] cursor-pointer text-white"
                >
                  {show ? <FaEye /> : <IoEyeOff />}
                </span>
              </div>

              <button
                onClick={handleForgetPassword}
                type="button"
                className="text-sm text-white hover:underline"
              >
                Forgot password?
              </button>

              <button
                type="submit"
                className="my-btn w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition-all"
              >
                Login
              </button>

           
              <div className="flex items-center justify-center gap-2 my-2">
                <div className="h-px w-16 bg-white/30"></div>
                <span className="text-sm text-white/70">or</span>
                <div className="h-px w-16 bg-white/30"></div>
              </div>

             
              <button
                type="button"
                onClick={handleGoogleSignin}
                className="flex items-center justify-center gap-3 bg-white text-gray-800 px-5 py-2 rounded-lg w-full font-semibold hover:bg-gray-100 transition-colors"
              >
                <img
                  src="https://www.svgrepo.com/show/475656/google-color.svg"
                  alt="google"
                  className="w-5 h-5"
                />
                Continue with Google
              </button>

         
              <button
                type="button"
                onClick={handleGithubSignin}
                className="flex items-center justify-center gap-3 bg-white text-gray-800 px-5 py-2 rounded-lg w-full font-semibold hover:bg-gray-100 transition-colors"
              >
                <img
                  src="https://img.icons8.com/fluency/48/github.png"
                  alt="github"
                  className="w-5 h-5"
                />
                Continue with GitHub
              </button>

              <p className="text-center text-sm text-white/80 mt-3">
                Don’t have an account?{" "}
                <Link
                  to="/auth/register"
                  className="text-pink-300 hover:text-white underline"
                >
                  Register
                </Link>
              </p>
            </form>
          </div>
        </div>
    
    </div>
  );
};

export default Login;

