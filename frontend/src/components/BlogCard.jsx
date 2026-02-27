import { Link } from "react-router-dom";

export default function BlogCard({ blog }) {
  return (
    <div className="glass p-6 mb-6 hover:scale-[1.02] transition">
      <h2 className="text-2xl font-bold text-white mb-2">{blog.title}</h2>

      <p className="text-gray-200 mb-4">{blog.content.slice(0, 120)}...</p>

      <div className="flex justify-between items-center">
        <span className="text-sm text-purple-200">✍️ {blog.author}</span>

        <Link
          className="text-purple-300 hover:underline"
          to={`/blog/${blog.id}`}
        >
          Read More →
        </Link>
      </div>
    </div>
  );
}
