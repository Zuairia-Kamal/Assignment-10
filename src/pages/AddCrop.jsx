import React, { useState, useContext } from "react";
import { toast } from "react-toastify";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { PostsContext } from "../layout/Mainlayout";

const AddCrop = () => {
  const { user } = useContext(AuthContext);
  const { setPosts } = useContext(PostsContext);
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!user?.email) {
      toast.error("Please log in before adding a crop");
      return;
    }

    const crop = {
      name,
      description,
      image,
      owner: {
        ownerName: user.displayName || user?.name || "Anonymous",
        ownerEmail: user.email,
      },
      createdAt: new Date().toISOString(),
    };

    try {
      const res = await fetch("http://localhost:3000/crops", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(crop),
      });

      if (!res.ok) throw new Error(`HTTP ${res.status}`);

      const data = await res.json();
      const newPost = { ...crop, _id: data.result.insertedId };
      setPosts((prev) => [newPost, ...prev]);
      toast.success("Crop added successfully!");
      navigate("/my-posts");
    } catch (err) {
      console.error(err);
      toast.error("Failed to add crop");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-6 py-16"
         style={{
           backgroundImage: "url('https://i.ibb.co/Qy3k58j/i2.jpg')",
           backgroundSize: "cover",
           backgroundPosition: "center",
         }}
    >
      <div className="w-full max-w-lg bg-white/90 backdrop-blur-md rounded-3xl shadow-xl border border-emerald-200 p-8 md:p-10">
        <h2 className="text-4xl font-extrabold text-emerald-700 mb-4 text-center drop-shadow-md">
          Add New Crop
        </h2>
        <p className="text-gray-700 text-center mb-8">
          Share your crop with the community. 
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-emerald-800 font-semibold mb-2">
              Crop Name
            </label>
            <input
              type="text"
              placeholder="e.g. Organic Wheat"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="border border-emerald-300 focus:border-emerald-500 focus:ring-emerald-200 w-full p-3 rounded-xl outline-none shadow-sm transition duration-300"
              required
            />
          </div>

          <div>
            <label className="block text-emerald-800 font-semibold mb-2">
              Description
            </label>
            <textarea
              placeholder="Write a short description..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="border border-emerald-300 focus:border-emerald-500 focus:ring-emerald-200 w-full p-3 rounded-xl outline-none h-32 resize-none shadow-sm transition duration-300"
              required
            />
          </div>

          <div>
            <label className="block text-emerald-800 font-semibold mb-2">
              Image URL
            </label>
            <input
              type="text"
              placeholder="Paste crop image link here"
              value={image}
              onChange={(e) => setImage(e.target.value)}
              className="border border-emerald-300 focus:border-emerald-500 focus:ring-emerald-200 w-full p-3 rounded-xl outline-none shadow-sm transition duration-300"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-emerald-500 to-green-400 hover:from-green-400 hover:to-emerald-500 text-white font-bold py-3 rounded-xl shadow-lg transition duration-300"
          >
            Add Crop
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddCrop;
