import React from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

const Home = () => {
  const navigate = useNavigate();

  return (
    <>
     
      <div className="p-8 text-center space-y-4">
        <h1 className="text-3xl font-bold">Welcome to CertifyChain</h1>
        <p className="text-gray-700">Verify certificates instantly using blockchain technology.</p>

        {/* Navigation Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mt-4">
          <button
            onClick={() => navigate("/verify")}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            Verify Certificate
          </button>
          <button
            onClick={() => navigate("/university/register")}
            className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
          >
            University Register
          </button>
          <button
            onClick={() => navigate("/university/login")}
            className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
          >
            University Login
          </button>
          <button
            onClick={() => navigate("/admin/login")}
            className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
          >
            Admin Login
          </button>
        </div>
      </div>
    </>
  );
};

export default Home;