
import React from "react";
import { Link } from "react-router-dom";

const CropCard = ({ crop }) => {
  const {
    _id,
    name,
    type,
    pricePerUnit,
    unit,
    quantity,
    description,
    location,
    image,
  } = crop;

  return (
    <div className="border rounded-lg shadow hover:shadow-lg transition p-4 flex flex-col">
    
      <img
        src={image || "https://via.placeholder.com/300x200?text=No+Image"}
        alt={name}
        className="w-full h-48 object-cover rounded-md mb-4"
      />


      <h2 className="text-lg font-bold mb-1">{name}</h2>
      <p className="text-sm text-gray-600 mb-1">Type: {type}</p>
      <p className="text-sm text-gray-600 mb-1">Price: {pricePerUnit} per {unit}</p>
      <p className="text-sm text-gray-600 mb-1">Available: {quantity} {unit}</p>
      <p className="text-sm text-gray-600 mb-2 line-clamp-2">{description}</p>
      <p className="text-sm text-gray-500 mb-3">Location: {location}</p>

   
      <Link
        to={`/crop-details/${_id}`}
        className="mt-auto px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 text-center"
      >
        View Details
      </Link>
    </div>
  );
};

export default CropCard;
