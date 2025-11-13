
import React, { useEffect, useState } from "react";

const PlantDecor = () => {
  const [plants, setPlants] = useState([]);

  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL}/decor`)
      .then((res) => res.json())
      .then((data) => setPlants(data))
      .catch((err) => console.error("Error loading plants:", err));
  }, []);

  return (
    <div
      className="min-h-screen py-16 bg-gradient-to-b from-green-50 to-green-100 relative overflow-hidden"
      style={{
        backgroundImage:
          "url('https://i.ibb.co/LdRGch73/spring-flowers-65de4a13478ee.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
    
      <div className="absolute inset-0 bg-green-50/60 backdrop-blur-sm"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <h2 className="text-5xl md:text-6xl font-serif font-bold text-yellow-400 text-center mb-12 drop-shadow-lg">
          Home Decor Plants
        </h2>

        <div className="grid gap-10 md:grid-cols-2 mb-16">
      
          <div className="backdrop-blur-lg bg-white/30 rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500">
            <h3 className="text-3xl font-serif font-bold text-green-900 mb-6 text-center">
              Supporting Agriculture
            </h3>
            <p className="text-yellow-900 text-lg leading-relaxed text-center">
              Agriculture is the foundation of human survival and development. It provides food, supports the economy, and maintains environmental balance. Supporting farmers means better technology, fair wages, and sustainable practices — securing our future.
            </p>
          </div>


          <div className="backdrop-blur-lg bg-white/30 rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500">
            <h3 className="text-3xl font-serif font-bold text-green-900 mb-6 text-center">
              Improves Air Quality
            </h3>
            <p className="text-yellow-900 text-lg leading-relaxed text-center">
              Plants absorb carbon dioxide and release oxygen, making indoor air cleaner and healthier. They also filter harmful toxins for a fresher, safer home environment.
            </p>
          </div>

    
          <div className="backdrop-blur-lg bg-white/30 rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500">
            <h3 className="text-3xl font-serif font-bold text-green-900 mb-6 text-center">
              Reduces Carbon Footprint
            </h3>
            <p className="text-yellow-900 text-lg leading-relaxed text-center">
              Growing plants helps capture CO₂, attract beneficial insects, and reduce home heat absorption. Even small greenery contributes to a greener, more sustainable environment.
            </p>
          </div>
        </div>

        {/* Plant Items */}
        {plants.length === 0 ? (
          <p className="text-center text-gray-600 font-serif text-2xl mt-16">
            Loading 🌿🌿🌿
          </p>
        ) : (
          <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {plants.map((p) => (
              <div
                key={p.decorId}
                className="bg-white/40 backdrop-blur-md rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 border border-green-100 hover:scale-105"
              >
                <figure className="overflow-hidden rounded-t-3xl">
                  <img
                    src={p.image}
                    alt={p.decorName}
                    className="h-64 w-full object-cover transition-transform duration-500 hover:scale-110"
                  />
                </figure>

                <div className="p-6 text-center">
                  <h3 className="text-2xl font-bold text-green-900 mb-2">
                    {p.decorName}
                  </h3>
                  <p className="text-gray-700 mb-3">{p.category}</p>
                  <div className="flex justify-center items-center gap-4">
                    <span className="text-green-700 font-semibold text-lg">
                      ${p.price}
                    </span>
                    <span className="text-yellow-500 font-semibold">
                      ⭐ {p.rating}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default PlantDecor;
