import React, { useState, useEffect } from "react";
import Loader from "../components/Loader";
import { toast } from "react-toastify";
import { getAuth } from "firebase/auth";

const Profile = () => {
  const [loading, setLoading] = useState(true);
  const [saved, setSaved] = useState(false);
  const [profile, setProfile] = useState({
    name: "",
    email: "",
    photo: "",
  });

  useEffect(() => {
    const auth = getAuth();
    const user = auth.currentUser;

    if (user) {
      setProfile({
        name: user.displayName || "",
        email: user.email || "",
        photo: user.photoURL || "",
      });
    }
    setLoading(false);
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProfile((prev) => ({ ...prev, [name]: value }));
    setSaved(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    toast.success("Profile saved successfully!");
    setSaved(true);
  };

  if (loading) return <Loader message="Loading profile..." />;

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-green-100 relative overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute top-[-100px] left-[-100px] w-72 h-72 bg-green-200 rounded-full mix-blend-multiply filter blur-2xl opacity-40 animate-blob"></div>
      <div className="absolute bottom-[-120px] right-[-100px] w-96 h-96 bg-green-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>

      {/* Profile Card */}
      <div className="relative z-10 bg-white rounded-3xl shadow-xl max-w-md w-full p-8">
        <h2 className="text-3xl font-extrabold text-gray-800 mb-8 text-center">
          My Profile
        </h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Profile Photo */}
          <div className="flex flex-col items-center">
            <div className="w-28 h-28 mb-3 rounded-full overflow-hidden border-4 border-green-300 shadow-inner">
              <img
                src={profile.photo || "https://via.placeholder.com/100"}
                alt="Profile"
                className="w-full h-full object-cover"
              />
            </div>
            <input
              type="text"
              name="photo"
              value={profile.photo}
              onChange={handleChange}
              placeholder="Photo URL"
              className="border border-gray-300 rounded-full p-2 w-full max-w-xs text-center focus:ring-2 focus:ring-green-400 focus:outline-none transition-shadow duration-200"
            />
          </div>

          {/* Name Field */}
          <div className="flex flex-col">
            <label className="font-semibold text-gray-700 mb-1">Name</label>
            <input
              type="text"
              name="name"
              value={profile.name}
              onChange={handleChange}
              className="border border-gray-300 rounded-xl p-3 w-full focus:ring-2 focus:ring-green-400 focus:outline-none transition-shadow duration-200"
              placeholder="Enter your name"
              required
            />
          </div>

          {/* Email Field */}
          <div className="flex flex-col">
            <label className="font-semibold text-gray-700 mb-1">Email</label>
            <input
              type="email"
              name="email"
              value={profile.email}
              onChange={handleChange}
              className="border border-gray-300 rounded-xl p-3 w-full focus:ring-2 focus:ring-green-400 focus:outline-none transition-shadow duration-200"
              placeholder="Enter email manually if not logged in"
              required
            />
          </div>

          {/* Save Button */}
          {!saved && (
            <div className="text-center">
              <button
                type="submit"
                className="bg-green-500 text-white font-bold px-8 py-3 rounded-full shadow-md hover:bg-green-600 hover:shadow-lg transition-all duration-200"
              >
                Save Profile
              </button>
            </div>
          )}

          {saved && (
            <p className="text-green-700 font-medium text-center mt-4">
              Profile saved successfully!
            </p>
          )}
        </form>
      </div>
    </div>
  );
};

export default Profile;
