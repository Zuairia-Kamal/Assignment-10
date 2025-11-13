import React, { useEffect, useState, useContext } from "react";
import { useParams } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { PostsContext } from "../layout/Mainlayout"; 
import Loader from "../components/Loader";
import ConfirmModal from "../components/ConfirmModal";
import { toast } from "react-toastify";

const API_URL = import.meta.env.VITE_API_URL;

const CropDetails = () => {
  const { id } = useParams();
  const { user } = useContext(AuthContext);
  const { posts, setPosts } = useContext(PostsContext); 
  const [crop, setCrop] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(0);
  const [message, setMessage] = useState("");
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    fetch(`${API_URL}/crops/${id}`)
      .then(res => res.json())
      .then(data => {
        setCrop(data);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <Loader />;

  const isOwner = crop?.owner?.ownerEmail === user?.email;
  const alreadyInterested = crop?.interests?.some(i => i.userEmail === user?.email);
  const totalPrice = (crop?.pricePerUnit || 0) * quantity;

  const handleSubmitInterest = async () => {
    if (quantity < 1) {
      toast.error("Quantity must be at least 1");
      return;
    }

    const token = await user.getIdToken();

    const interest = { quantity, message };

    const res = await fetch(`${API_URL}/crops/${id}/interests`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(interest),
    });

    const data = await res.json();

    if (res.ok) {
      toast.success("Interest submitted successfully!");
      setCrop(prev => ({
        ...prev,
        interests: [...(prev.interests || []), data.interest],
      }));

      setPosts(prev => [
        {
           _id: data._id,  
          cropId: crop._id,
          cropName: crop.name,
          ownerName: crop.owner.ownerName,
          quantity: data.interest.quantity,
          message: data.interest.message,
          status: data.interest.status,
        },
        ...prev,
      ]);

      setShowModal(false);
    } else {
      toast.error(data.message || "Failed to submit interest");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
  
      <div className="relative w-full h-[450px] md:h-[550px] overflow-hidden">
        <img
          src={crop.image}
          alt={crop.name}
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-black/40 flex flex-col justify-end p-8">
          <h1 className="text-4xl md:text-5xl text-white font-bold drop-shadow-lg">
            {crop.name}
          </h1>
          <p className="text-green-200 mt-2 text-lg">
            By {crop.owner?.ownerName || "Anonymous"}
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 md:px-12 mt-10 grid grid-cols-1 lg:grid-cols-3 gap-10">
     
        <div className="lg:col-span-2 bg-white rounded-3xl shadow-lg p-8 md:p-12">
          <h2 className="text-2xl font-bold text-green-800 mb-4">Crop Details</h2>
          <p className="text-gray-700 mb-6">{crop.description}</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-gray-700 font-semibold">
            <div className="bg-green-50 p-4 rounded-xl shadow-inner">
              <p className="text-sm">Unit</p>
              <p className="text-green-700 text-lg">{crop.unit}</p>
            </div>
            <div className="bg-green-50 p-4 rounded-xl shadow-inner">
              <p className="text-sm">Price per Unit</p>
              <p className="text-green-700 text-lg">${crop.pricePerUnit}</p>
            </div>
          </div>
        </div>

        {!isOwner && !alreadyInterested && (
          <div className="bg-white rounded-3xl shadow-xl p-6 md:p-8 flex flex-col justify-between">
            <h3 className="text-xl font-bold text-green-700 mb-4">Send Interest</h3>
            <input
              type="number"
              value={quantity}
              onChange={(e) => setQuantity(Number(e.target.value))}
              placeholder="Quantity"
              className="w-full mb-3 p-3 border border-green-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-400 transition duration-300"
            />
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Message (optional)"
              className="w-full mb-3 p-3 border border-green-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-400 transition duration-300"
            />
            <p className="mb-4 text-gray-700 font-medium">Total Price: <span className="text-green-700">${totalPrice}</span></p>
            <button
              className="w-full bg-gradient-to-r from-green-600 to-green-400 hover:from-green-500 hover:to-green-500 text-white font-bold py-3 rounded-2xl shadow-lg transition duration-300"
              onClick={() => setShowModal(true)}
            >
              Submit Interest
            </button>

            {showModal && (
              <ConfirmModal
                message="Confirm interest submission?"
                onConfirm={handleSubmitInterest} 
                onCancel={() => setShowModal(false)}
              />
            )}
          </div>
        )}

        {alreadyInterested && !isOwner && (
          <p className="mt-6 text-center text-blue-500 font-semibold lg:col-span-3">
            You’ve already sent an interest for this crop.
          </p>
        )}
      </div>
    </div>
  );
};

export default CropDetails;
