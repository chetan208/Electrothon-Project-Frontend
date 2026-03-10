import React from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

const VerifyCertificate = () => {
  const navigate = useNavigate();

  return (
    <>
      <div className="p-8 max-w-md mx-auto space-y-4">
        <h2 className="text-2xl font-bold">Verify Certificate</h2>

        <input
          type="text"
          placeholder="Enter Certificate Hash"
          className="border p-2 w-full rounded"
        />

        <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
          Verify
        </button>

        {/* Navigation Buttons */}
        <div className="flex flex-wrap gap-2 mt-4">
          <button
            onClick={() => navigate("/")}
            className="bg-gray-600 text-white px-4 py-2 rounded hover:bg-gray-700"
          >
            Home
          </button>
          <button
            onClick={() => navigate("/certificate/12345")}
            className="bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700"
          >
            View Certificate Example
          </button>
        </div>
      </div>
    </>
  );
};

export default VerifyCertificate;