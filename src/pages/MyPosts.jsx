
import React, { useContext, useEffect, useState } from "react";
import { toast } from "react-toastify";
import { AuthContext } from "../context/AuthContext";
import Loader from "../components/Loader";
import Modal from "../components/Modal";
import { PostsContext } from "../layout/Mainlayout";

const MyPosts = () => {
  const { user } = useContext(AuthContext);
  const { posts, setPosts } = useContext(PostsContext);

  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPost, setSelectedPost] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({});

  const fetchPosts = async () => {
    if (!user) return;
    setLoading(true);

    try {
      const token = await user.getIdToken();
       const email = user.email;
        const encodedEmail = encodeURIComponent(user.email);

      const res = await fetch(
        `https://krishilink-server.vercel.app/crops/my-posts/${encodedEmail}`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (!res.ok) throw new Error("Failed to fetch posts");
      const data = await res.json();
      setPosts(data);
    } catch (err) {
      console.error(err);
      toast.error("Failed to fetch your posts.");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!user) return;
    if (!confirm("Are you sure you want to delete this post?")) return;

    try {
      const token = await user.getIdToken();

      const res = await fetch(
        `https://krishilink-server.vercel.app/crops/${id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (!res.ok) throw new Error("Delete failed");
      setPosts((prev) => prev.filter((p) => p._id !== id));
      toast.success("Post deleted successfully!");
    } catch (err) {
      console.error(err);
      toast.error("Failed to delete post.");
    }
  };

  useEffect(() => {
    if (user) fetchPosts();
  }, [user]);

  if (loading) return <Loader />;

  return (
    <div className="p-5">
      <h2 className="text-2xl font-bold mb-4">My Posts</h2>

      {posts.length === 0 ? (
        <p>No posts found.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {posts.map((post) => (
            <div key={post._id} className="border rounded-lg p-3 shadow">
              <img
                src={post.image}
                alt={post.name}
                className="w-full h-40 object-cover rounded"
              />
              <h3 className="text-lg font-semibold mt-2">{post.name}</h3>
              <p className="text-gray-700 text-sm">{post.description}</p>
              <div className="flex justify-between mt-3">
                <button
                  className="bg-yellow-500 text-white px-3 py-1 rounded"
                  onClick={() => {
                    setSelectedPost(post);
                    setEditData(post);
                    setIsEditing(true);
                    setIsModalOpen(true);
                  }}
                >
                  Edit
                </button>
                <button
                  className="bg-red-600 text-white px-3 py-1 rounded"
                  onClick={() => handleDelete(post._id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {isModalOpen && (
        <Modal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          post={selectedPost}
          isEditing={isEditing}
          editData={editData}
          setEditData={setEditData}
          fetchPosts={fetchPosts}
        />
      )}
    </div>
  );
};

export default MyPosts;
