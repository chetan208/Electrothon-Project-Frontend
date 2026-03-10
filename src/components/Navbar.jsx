import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="bg-blue-600 text-white p-4 flex justify-between">
      <div className="font-bold text-xl">CertifyChain</div>
      <div className="space-x-4">
        <Link to="/" className="hover:underline">Home</Link>
        <Link to="/verify-certificate" className="hover:underline">Verify</Link>
        <Link to="/university-login" className="hover:underline">University</Link>
        <Link to="/admin-login" className="hover:underline">Admin</Link>
      </div>
    </nav>
  );
};

export default Navbar;