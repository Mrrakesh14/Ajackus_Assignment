import { useState } from "react";
import api from "../services/api";
import AISuggestions from "../components/AISuggestions";

export default function BlogForm() {
  const [form, setForm] = useState({
    title: "",
    content: "",
    author: "",
  });

  const [suggestions, setSuggestions] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const generateAI = async () => {
    setLoading(true);
    const res = await api.post("/ai-suggestions", form);
    setSuggestions(res.data.suggestions);
    setLoading(false);
  };

  const submit = async () => {
    await api.post("/blogs", form);
    alert("Blog Saved!");
  };

  return (
    <div className="pt-24 max-w-3xl mx-auto px-4">
      <div className="glass p-8">
        <h2 className="text-3xl text-white font-bold mb-6">Write Blog</h2>

        <input
          name="title"
          placeholder="Title"
          className="w-full p-3 mb-4 rounded bg-white/20 text-white"
          onChange={handleChange}
        />

        <textarea
          name="content"
          placeholder="Content"
          rows="6"
          className="w-full p-3 mb-4 rounded bg-white/20 text-white"
          onChange={handleChange}
        />

        <input
          name="author"
          placeholder="Author"
          className="w-full p-3 mb-4 rounded bg-white/20 text-white"
          onChange={handleChange}
        />

        <div className="flex gap-3">
          <button
            onClick={generateAI}
            className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded"
          >
            Generate AI
          </button>

          <button
            onClick={submit}
            className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded"
          >
            Publish
          </button>
        </div>

        {loading && <p className="text-white mt-4">Generating...</p>}

        {suggestions && (
          <div className="glass p-4 mt-4 text-white">
            <h3 className="font-bold mb-2">AI Suggestions</h3>
            <pre>{suggestions}</pre>
          </div>
        )}
      </div>
    </div>
  );
}
