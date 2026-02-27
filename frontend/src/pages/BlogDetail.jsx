import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../services/api";

export default function BlogDetail() {
  const { id } = useParams();
  const [blog, setBlog] = useState(null);

  useEffect(() => {
    fetchBlog();
  }, []);

  const fetchBlog = async () => {
    const res = await api.get(`/blogs/${id}`);
    setBlog(res.data);
  };

  if (!blog) return <p>Loading...</p>;

  return (
    <div className="pt-24 max-w-3xl mx-auto px-4">
      <div className="glass p-8">
        <h1 className="text-4xl text-white font-bold mb-4">{blog.title}</h1>

        <p className="text-gray-200 mb-6">{blog.content}</p>

        <span className="text-purple-300">✍️ {blog.author}</span>
      </div>
    </div>
  );
}
