import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import BlogList from "./pages/BlogList";
import BlogForm from "./pages/BlogForm";
import BlogDetail from "./pages/BlogDetail";
import "./index.css";
function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<BlogList />} />
        <Route path="/create" element={<BlogForm />} />
        <Route path="/blog/:id" element={<BlogDetail />} />
      </Routes>
    </>
  );
}

export default App;
