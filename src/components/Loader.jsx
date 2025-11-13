
import React from "react";

const Loader = ({ message = "Loading..." }) => {
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black bg-opacity-30">
      <div className="flex flex-col items-center">
      
        <div className="w-16 h-16 border-4 border-t-4 border-gray-300 border-t-green-500 rounded-full animate-spin mb-4"></div>
     
        <p className="text-white text-lg font-medium">{message}</p>
      </div>
    </div>
  );
};

export default Loader;
