import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from './pages/Home.jsx';
import VerifyCertificate from './pages/VerifyCertificate.jsx';
import CertificateDetails from './pages/CertificateDetails.jsx';
import UniversityRegister from './pages/UniversityRegister.jsx';
import UniversityLogin from './pages/UniversityLogin.jsx';
import UniversityDashboard from './pages/UniversityDashboard.jsx';
import IssueCertificate from './pages/IssueCertificate.jsx';
import IssuedCertificates from './pages/IssuedCertificates.jsx';
import AdminLogin from './pages/AdminLogin.jsx';
import AdminDashboard from './pages/AdminDashboard.jsx';

const router = createBrowserRouter([
  {
    element: <App />,
    children: [
      // Public Pages
      { path: "/", element: <Home /> },
      { path: "/verify", element: <VerifyCertificate /> },
      { path: "/certificate/:hash", element: <CertificateDetails /> },

      // University
      { path: "/university/register", element: <UniversityRegister /> },
      { path: "/university/login", element: <UniversityLogin /> },
      { path: "/university/dashboard", element: <UniversityDashboard /> },
      { path: "/university/issue", element: <IssueCertificate /> },
      { path: "/university/certificates", element: <IssuedCertificates /> },

      // Admin
      { path: "/admin/login", element: <AdminLogin /> },
      { path: "/admin/dashboard", element: <AdminDashboard /> },
    ],
  },
]);

createRoot(document.getElementById('root')).render(
  <RouterProvider router={router} />
)
