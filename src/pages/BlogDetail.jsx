import { useParams, Link } from "react-router-dom";

const blogs = [
  {
    id: "organic-farming",
    title: "Organic Farming Tips",
    description:
      "Discover how to grow healthy, chemical-free crops while protecting the environment. Learn essential techniques like composting, crop rotation, natural pest control, and water-efficient irrigation that boost both yield and sustainability.",
  },
  {
    id: "market-trends",
    title: "Market Trends 2025",
    description:
      "Explore the latest crop market updates and price trends for 2025. Gain insights into demand shifts for vegetables, fruits, and grains, helping farmers and traders make smarter business decisions.",
  },
  {
    id: "sustainable-agriculture",
    title: "Sustainable Agriculture",
    description:
      "Uncover innovative methods for long-term productivity through eco-friendly practices. Learn about soil conservation, biodiversity support, organic fertilization, and smart irrigation strategies for a greener future.",
  },
];

const BlogDetail = () => {
  const { blogId } = useParams();
  const blog = blogs.find((b) => b.id === blogId);

  if (!blog) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-emerald-50">
        <div className="bg-white shadow-lg rounded-xl p-10 text-center max-w-lg border border-emerald-100">
          <h2 className="text-3xl font-bold mb-4 text-emerald-800">
            Blog Not Found
          </h2>
          <Link
            to="/"
            className="text-emerald-700 font-medium hover:underline transition"
          >
            Go Back Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-emerald-50 flex items-center justify-center px-6 py-16">
      <div className="max-w-2xl w-full bg-white rounded-2xl shadow-md border border-emerald-100 p-10">
        <h1 className="text-3xl md:text-4xl font-bold text-emerald-800 mb-6 text-center">
          {blog.title}
        </h1>

        <p className="text-gray-700 text-lg leading-relaxed text-center mb-10">
          {blog.description}
        </p>

        <div className="text-center">
          <Link
            to="/"
            className="inline-block px-6 py-3 bg-emerald-600 text-white font-semibold rounded-lg hover:bg-emerald-700 transition-all duration-200"
          >
            ← Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default BlogDetail;

