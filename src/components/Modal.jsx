import React, { useContext } from "react";
import { toast } from "react-toastify";
import { AuthContext } from "../context/AuthContext";

const Modal = ({ isOpen, onClose, post, isEditing, editData, setEditData, fetchPosts }) => {
  const { user } = useContext(AuthContext); 

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEditData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!post?._id) {
      toast.error("Invalid post ID.");
      return;
    }

    try {
      const token = await user.getIdToken();

      const res = await fetch(
        `https://krishilink-server.vercel.app/crops/${post._id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`, 
          },
          body: JSON.stringify(editData),
        }
      );

      if (!res.ok) throw new Error(`HTTP ${res.status}`);

      toast.success("Post updated successfully!");
      await fetchPosts(); 
      onClose(); 
    } catch (err) {
      console.error("Error updating post:", err);
      toast.error("Failed to update post.");
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center">
      <div className="bg-white p-6 rounded-lg w-96 relative">
        <h2 className="text-xl font-semibold mb-4">
          {isEditing ? "Edit Crop" : "Add Crop"}
        </h2>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            value={editData.name || ""}
            onChange={handleChange}
            placeholder="Crop Name"
            className="w-full border p-2 mb-2 rounded"
            required
          />
          <input
            type="text"
            name="description"
            value={editData.description || ""}
            onChange={handleChange}
            placeholder="Description"
            className="w-full border p-2 mb-2 rounded"
            required
          />
          <input
            type="text"
            name="pricePerUnit"
            value={editData.pricePerUnit || ""}
            onChange={handleChange}
            placeholder="Price per unit"
            className="w-full border p-2 mb-2 rounded"
            required
          />
          <input
            type="text"
            name="location"
            value={editData.location || ""}
            onChange={handleChange}
            placeholder="Location"
            className="w-full border p-2 mb-2 rounded"
            required
          />

          <div className="flex justify-end gap-2 mt-3">
            <button
              type="button"
              onClick={onClose}
              className="bg-gray-400 text-white px-3 py-1 rounded"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="bg-green-600 text-white px-3 py-1 rounded"
            >
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Modal;