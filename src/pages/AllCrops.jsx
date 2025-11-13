import React, { useEffect, useState } from "react";
import CropCard from "../components/CropCard";

const AllCrops = () => {
  const [crops, setCrops] = useState([]);
  const [filteredCrops, setFilteredCrops] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    const fetchCrops = async () => {
      try {
        const res = await fetch(`${import.meta.env.VITE_API_URL}/crops`);
        if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
        const data = await res.json();
        setCrops(data);
        setFilteredCrops(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchCrops();
  }, []);

  useEffect(() => {
    if (!searchTerm) {
      setFilteredCrops(crops);
    } else {
      const lower = searchTerm.toLowerCase();
      setFilteredCrops(
        crops.filter(
          (c) =>
            (c.name?.toLowerCase().includes(lower) ?? false) ||
            (c.type?.toLowerCase().includes(lower) ?? false) ||
            (c.location?.toLowerCase().includes(lower) ?? false)
        )
      );
    }
  }, [searchTerm, crops]);

  if (loading) return <p className="text-center py-20">Loading crops...</p>;
  if (error)
    return <p className="text-center py-20 text-red-500">Error: {error}</p>;
  if (filteredCrops.length === 0)
    return <p className="text-center py-20 text-gray-500">No crops found.</p>;

  return (
    <section className="bg-green-50 min-h-screen py-16 px-6 md:px-12">
      <h2 className="text-4xl font-serif font-bold text-center text-green-800 mb-10">
        All Crops
      </h2>

      <div className="flex justify-center mb-12">
        <input
          type="text"
          placeholder="Search by name, type, or location..."
          className="w-full max-w-md p-3 border border-green-200 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-green-300"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className=" sm:columns-1 lg:columns-4 gap-8 space-y-6">
        {filteredCrops.map((crop) => (
          <div
            key={crop._id}
            className="break-inside-avoid rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition transform hover:scale-105 mb-6"
          >
            <CropCard crop={crop} />
          </div>
        ))}
      </div>
    </section>
  );
};

export default AllCrops;
