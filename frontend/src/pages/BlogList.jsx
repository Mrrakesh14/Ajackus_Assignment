import { useEffect, useState } from "react";
import api from "../services/api";
import BlogCard from "../components/BlogCard";

export default function BlogList() {
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    fetchBlogs();
  }, []);

  const fetchBlogs = async () => {
    const res = await api.get("/blogs");
    setBlogs(res.data);
  };

  return (
    <div className="pt-24 max-w-4xl mx-auto px-4">
      <h1 className="text-4xl font-bold text-white mb-8">Latest Blogs</h1>

      {blogs.map((blog) => (
        <BlogCard key={blog.id} blog={blog} />
      ))}
    </div>
  );
}
