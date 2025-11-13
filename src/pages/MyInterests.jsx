import React, { useState, useContext } from "react";
import { PostsContext } from "../layout/Mainlayout";
import { Link } from "react-router-dom";

const MyInterests = () => {
  const { posts } = useContext(PostsContext);
  const [sortStatus, setSortStatus] = useState("all");

  const filteredInterests =
    sortStatus === "all"
      ? posts
      : posts.filter((interest) => interest.status === sortStatus);

  return (
    <div className="container mx-auto p-4">
      <h2 className="text-2xl font-bold mb-6 text-center">My Interests</h2>
      <div className="mb-4 flex justify-center space-x-4">
        <button
          className={`px-4 py-2 rounded ${
            sortStatus === "all" ? "bg-blue-500 text-white" : "bg-gray-200"
          }`}
          onClick={() => setSortStatus("all")}
        >
          All
        </button>
        <button
          className={`px-4 py-2 rounded ${
            sortStatus === "pending" ? "bg-blue-500 text-white" : "bg-gray-200"
          }`}
          onClick={() => setSortStatus("pending")}
        >
          Pending
        </button>
      </div>

      {filteredInterests.length === 0 ? (
        <p className="text-center text-gray-500 mt-10">No interests found.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white border rounded shadow">
            <thead className="bg-gray-100">
              <tr>
                <th className="py-2 px-4 border">Crop Name</th>
                <th className="py-2 px-4 border">Owner</th>
                <th className="py-2 px-4 border">Quantity</th>
                <th className="py-2 px-4 border">Message</th>
                <th className="py-2 px-4 border">Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredInterests.map((interest) => (
                <tr key={interest._id} className="text-center">
                  <td className="py-2 px-4 border">
                    <Link
                      to={`/crops/${interest.cropId}`}
                      className="text-blue-600 hover:underline"
                    >
                      {interest.cropName}
                    </Link>
                  </td>
                  <td className="py-2 px-4 border">{interest.ownerName}</td>
                  <td className="py-2 px-4 border">{interest.quantity}</td>
                  <td className="py-2 px-4 border">{interest.message}</td>
                  <td
                    className={`py-2 px-4 border font-semibold ${
                      interest.status === "pending"
                        ? "text-yellow-600"
                        : interest.status === "accepted"
                        ? "text-green-600"
                        : "text-red-600"
                    }`}
                  >
                    {interest.status.charAt(0).toUpperCase() +
                      interest.status.slice(1)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default MyInterests;
