import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";

export default function NotFound() {
  return (
    <>
      <Navbar />
      <div className="pt-28 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-6xl font-extrabold mb-4">404</h1>
          <p className="text-gray-600 mb-6">Page not found.</p>
          <Link to="/" className="px-6 py-2 bg-black text-white rounded">Go Home</Link>
        </div>
      </div>
    </>
  );
}
