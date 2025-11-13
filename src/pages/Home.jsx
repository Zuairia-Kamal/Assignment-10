
import React, { useEffect, useState, useRef } from "react";
import { Link } from "react-router-dom";
import Loader from "../components/Loader";
import CropCard from "../components/CropCard";


const Home = () => {
  const [crops, setCrops] = useState([]);
  const [loading, setLoading] = useState(true);
  const heroImages = [
    "https://i.ibb.co/rKPC4rKp/7.png",
    "https://i.ibb.co/d44fjhYy/PP-Rose-Growing-rose-garden.jpg",
    "https://i.ibb.co/LdRGch73/spring-flowers-65de4a13478ee.jpg",
  ];
  const [currentHero, setCurrentHero] = useState(0);
  const heroTimer = useRef(null);

  useEffect(() => {
    heroTimer.current = setInterval(() => {
      setCurrentHero((s) => (s + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(heroTimer.current);
  }, [heroImages.length]);

  useEffect(() => {
    setLoading(true);
    fetch("http://localhost:3000/crops?limit=6&sort=desc")
      .then((res) => res.json())
      .then((data) => {
        setCrops(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching crops:", err);
        setCrops([]);
        setLoading(false);
      });
  }, []);

  if (loading) return <Loader message="Loading latest crops..." />;

return (
  <div className="text-gray-800 antialiased">


    <header className="relative h-[72vh] md:h-[66vh] lg:h-[74vh] overflow-hidden">
      <div className="absolute inset-0">
        {heroImages.map((src, idx) => (
          <div
            key={idx}
            className={`background-blur absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ${
              idx === currentHero ? "opacity-100" : "opacity-0 pointer-events-none"
            }`}
            style={{ backgroundImage: `url('${src}')` }}
            aria-hidden={idx !== currentHero}
          />
        ))}
      </div>

      <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/30" />

      <div className="relative z-20 container mx-auto px-6 h-full flex items-center">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <h1 className="mt-6 text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight text-white drop-shadow-lg">
              Connecting Farmers, Traders & Consumers — All in One Place
            </h1>
            <p className="mt-4 text-white/90 max-w-2xl text-base md:text-lg">
              A social agro-network to post crops, discover fresh produce, and connect directly with growers.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <Link
                to="/all-crops"
                className="px-6 py-3 rounded-md bg-emerald-600 hover:bg-emerald-700 text-white font-semibold shadow-md transition"
              >
                Explore Crops
              </Link>
              <Link
                to="/register"
                className="px-6 py-3 rounded-md bg-white/90 hover:bg-white text-emerald-700 font-medium shadow-sm transition"
              >
                Join the Community
              </Link>
            </div>

            <div className="mt-6 flex flex-wrap gap-4">
              <div className="inline-flex items-center gap-3 bg-white/20 text-white/95 px-3 py-2 rounded-full">
                <strong className="text-lg">+1200</strong>
                <span className="text-sm">Crops listed</span>
              </div>
              <div className="inline-flex items-center gap-3 bg-white/20 text-white/95 px-3 py-2 rounded-full">
                <strong className="text-lg">+800</strong>
                <span className="text-sm">Farmers</span>
              </div>
            </div>
          </div>


        </div>
      </div>
    </header>


    <section className="container mx-auto px-6 py-24">
      <div className="flex flex-col md:flex-row items-center justify-between mb-10 text-center md:text-left">
        <div>
          <h2 className="text-3xl font-bold text-emerald-900 tracking-tight">Latest Crops</h2>
          <p className="text-sm text-gray-600 mt-1">Recently posted by farmers from your region</p>
        </div>
        <Link to="/all-crops" className="text-emerald-700 font-medium hover:underline mt-4 md:mt-0">
          View all crops →
        </Link>
      </div>

      {crops.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {crops.slice(0, 6).map((crop) => (
            <div key={crop._id} className="transform hover:-translate-y-1 transition">
              <CropCard crop={crop} />
            </div>
          ))}
        </div>
      ) : (
        <p className="text-gray-500 text-center">No crops available yet.</p>
      )}
    </section>

    <section className="bg-emerald-50 py-24">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h3 className="text-3xl font-bold text-emerald-900 tracking-tight">How KrishiLink Works</h3>
          <p className="mt-3 text-gray-600">
            Post what you're growing, discover crops from other farmers, and connect directly to trade and collaborate.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              title: "1. Post Your Crop",
              text: "Add crop details: quantity, price, images and location. Posts are visible to everyone.",
            },
            {
              title: "2. Browse & Connect",
              text: "Search and filter crops. Message owners to show interest or negotiate details.",
            },
            {
              title: "3. Trade & Grow",
              text: "Direct, transparent deals between farmers and buyers — built on community trust.",
            },
          ].map((step, i) => (
            <div key={i} className="bg-white rounded-xl shadow-md p-8 text-center hover:shadow-lg transition">
              <div className="mx-auto w-16 h-16 flex items-center justify-center rounded-full bg-emerald-100 mb-4">
                <span className="text-2xl text-emerald-700 font-bold">{i + 1}</span>
              </div>
              <h4 className="font-semibold text-lg text-emerald-800">{step.title}</h4>
              <p className="mt-2 text-sm text-gray-600">{step.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>


<section className="container mx-auto px-6 py-24">
  <div className="flex flex-col md:flex-row items-center justify-between mb-10 text-center md:text-left">
    <div>
      <h2 className="text-3xl font-bold text-emerald-800 tracking-tight">Agro News & Blogs</h2>
      <p className="text-sm text-gray-600 mt-1">Latest tips and market trends</p>
    </div>
    <Link
      to="/blog"
      className="text-emerald-700 font-semibold hover:underline transition-colors mt-4 md:mt-0"
    >
      View all articles →
    </Link>
  </div>

  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
    {[
      {
        img: "https://i.ibb.co/JFspQ1Ww/image-3.jpg",
        title: "Organic Farming Tips",
        desc: "Practical steps to improve yield and soil health without chemicals.",
        link: "/blog/organic-farming",
      },
      {
        img: "https://i.ibb.co/SwtD6L9J/out-0-a167916d-6ec9-487e-9f4b-697a1819eebb.png",
        title: "Market Trends 2025",
        desc: "Analysis of supply, demand and pricing for the coming season.",
        link: "/blog/market-trends",
      },
      {
        img: "https://i.ibb.co/wZF7YQzN/image3-4.jpg",
        title: "Sustainable Agriculture",
        desc: "Long-term techniques to keep farms productive and eco-friendly.",
        link: "/blog/sustainable-agriculture",
      },
    ].map((blog, i) => (
      <article
        key={i}
        className="bg-white rounded-xl shadow-md overflow-hidden transform transition-all duration-300 hover:shadow-xl hover:scale-[1.02]"
      >
        <div className="overflow-hidden">
          <img
            src={blog.img}
            alt={blog.title}
            className="h-48 w-full object-cover transition-transform duration-300 ease-out hover:scale-105"
          />
        </div>
        <div className="p-5">
          <h3 className="font-semibold text-center text-emerald-900 text-lg">{blog.title}</h3>
          <p className="mt-2 text-sm text-gray-600 text-center">{blog.desc}</p>
          <Link
            to={blog.link}
            className="mt-3 block text-center text-emerald-700 font-medium hover:underline"
          >
            Read more →
          </Link>
        </div>
      </article>
    ))}
  </div>
</section>



    <section className="bg-gradient-to-r  from-emerald-50 to-white py-24">
      <div className="container mx-auto text-center px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div>
          <h3 className="text-3xl font-bold justify-center text-emerald-800">Why Choose KrishiLink?</h3>
          <ul className=" mx-auto space-y-3 text-center text-gray-600 leading-relaxed">
            <li>• Direct farmer-to-buyer connections — no middlemen.</li>
            <li>• Transparent listings with location and quantity details.</li>
            <li>• Interest/request management for owners and buyers.</li>
            <li>• Mobile-friendly and fast UI for rural networks.</li>
          </ul>
        </div>
                  <div className="lg:col-span-5">
            <div className="bg-white rounded-2xl shadow-2xl overflow-hidden transform lg:-translate-y-8">
              <img
                src={heroImages[(currentHero + 1) % heroImages.length]}
                alt="Farm preview"
                className="w-full h-56 object-cover"
              />
              <div className="p-6">
                <h3 className="font-semibold text-xl text-emerald-800">Fresh & Local</h3>
                <p className="mt-2 text-sm text-gray-600">
                  Handpicked produce from verified local farms. Browse posts, message owners and close deals directly.
                </p>

                <div className="mt-4 flex gap-3">
                  <Link to="/all-crops" className="text-emerald-700 text-center font-medium hover:underline">
                    Browse now →
                  </Link>
                  <Link
                    to="/add-crop"
                    className="ml-auto px-3 py-1.5 rounded bg-emerald-50 text-center text-emerald-700 text-sm"
                  >
                    Post Crop
                  </Link>
                </div>
              </div>
            </div>
          </div>
        <div className="bg-emerald-700 rounded-xl p-8 text-white shadow-md">
          <h4 className="text-xl font-semibold">Join our newsletter</h4>
          <p className="mt-2 text-sm text-emerald-100">Get market alerts and farming tips — monthly.</p>
          <form className="mt-4 flex gap-3">
            <input
              type="email"
              placeholder="Your email"
              className="flex-1 rounded-md px-4 py-2 text-gray-800"
            />
            <button type="button" className="px-4 py-2 bg-white text-emerald-800 rounded-md font-medium">
              Subscribe
            </button>
          </form>
        </div>
      </div>
    </section>
  </div>
);

};

export default Home;


// echo "# Assignment-10" >> README.md
// git init
// git add README.md
// git commit -m "first commit"
// git branch -M main
// git remote add origin https://github.com/Zuairia-Kamal/Assignment-10.git
// git push -u origin main
// …or push an existing repository from the command line
// git remote add origin https://github.com/Zuairia-Kamal/Assignment-10.git
// git branch -M main
// git push -u origin main

// echo "# Assignment-10-server.js" >> README.md
// git init
// git add README.md
// git commit -m "first commit"
// git branch -M main
// git remote add origin https://github.com/Zuairia-Kamal/Assignment-10-server.js.git
// git push -u origin main
// …or push an existing repository from the command line
// git remote add origin https://github.com/Zuairia-Kamal/Assignment-10-server.js.git
// git branch -M main
// git push -u origin main