import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <div className="glass fixed top-0 w-full z-50">
      <div className="max-w-6xl mx-auto flex justify-between items-center p-4">
        <h1 className="text-white text-2xl font-bold">GenAI Blog</h1>

        <div className="space-x-4">
          <Link className="text-white hover:text-purple-300" to="/">
            Home
          </Link>

          <Link className="text-white hover:text-purple-300" to="/create">
            Write
          </Link>
        </div>
      </div>
    </div>
  );
}
