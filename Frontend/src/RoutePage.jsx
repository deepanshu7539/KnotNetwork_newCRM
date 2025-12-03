import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { lazy, Suspense, useEffect } from "react";
import { isAuthenticated } from "./utils/auth";

// ScrollToTop component
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

// Lazy load components for better performance
const Home = lazy(() => import("./pages/Home"));
const About = lazy(() => import("./pages/About"));
const Contact = lazy(() => import("./pages/Contact"));
const Login = lazy(() => import("./pages/Login"));
const SuperAdminLogin = lazy(() => import("./pages/SuperAdminLogin"));
const Register = lazy(() => import("./pages/Register"));
const Services = lazy(() => import("./pages/Services"));
const Blog = lazy(() => import("./pages/Blog"));
const BlogDetails = lazy(() => import("./pages/BlogDetails"));
const Carrier = lazy(() => import("./pages/Carrier"));
const TollFreeNumber = lazy(() => import("./pages/products/TollFreeNumber"));
const TollFreeProvider = lazy(() =>
  import("./pages/products/TollFreeProvider")
);
// const KYCPage = lazy(() => import("./pages/KYCPage"));
const SuperAdminDashboard = lazy(() => import("./pages/SuperAdminDashboard"));
const Dashboard = lazy(() => import("./pages/Dashboard"));

// Loading component for Suspense
const LoadingSpinner = () => (
  <div className="flex justify-center items-center min-h-[400px]">
    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
  </div>
);

export default function RoutePage() {
  return (
    <>
      <ScrollToTop />
      <Suspense fallback={<LoadingSpinner />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />
          <Route path="/super-admin-login" element={<SuperAdminLogin />} />
          <Route path="/register" element={<Register />} />
          <Route path="/services" element={<Services />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<BlogDetails />} />
          <Route path="/carrier" element={<Carrier />} />
          <Route
            path="/products/toll-free-number"
            element={<TollFreeNumber />}
          />
          <Route
            path="/products/toll-free-provider"
            element={<TollFreeProvider />}
          />
          {/* <Route path="/kyc" element={<KYCPage />} /> */}
          <Route 
            path="/super-admin-dashboard" 
            element={
              localStorage.getItem('superAdminAccessToken') ? (
                <SuperAdminDashboard />
              ) : (
                <Navigate to="/super-admin-login" state={{ from: { pathname: "/super-admin-dashboard" } }} replace />
              )
            } 
          />
          <Route 
            path="/dashboard" 
            element={
              isAuthenticated() ? (
                <Dashboard />
              ) : (
                <Navigate to="/login" state={{ from: { pathname: "/dashboard" } }} replace />
              )
            } 
          />

          <Route path="*" element={<Home />} />
        </Routes>
      </Suspense>
    </>
  );
}
