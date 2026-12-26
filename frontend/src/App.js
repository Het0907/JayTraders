import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import ListProducts from './admin/ListProducts';
import AddItems from './admin/AddItems';
import Home from './IndustrialHomepage';
import Navbar from './components/Navbar';
import AboutUs from './about';
import ContactUs from './contactus';
import AdminDashboard from './AdminDashboard';
import EditItems from './admin/EditItems';
import RemoveItems from './admin/RemoveItems';
import CategoryPage from './CategoryPage';
import CategoryProducts from './CategoryProducts';
import ProductDetail from './ProductDetail';
import AdminRoute from './components/AdminRoute';
import Footer from './components/Footer';
import BrandVariants from './components/BrandVariants';
import ScrollToTop from './components/ScrollToTop';
import API_ENDPOINTS from './config/api';
import { NotFound } from './components/ui';

function Layout({ children }) {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow">{children}</main>
      <Footer />
    </div>
  );
}

function App() {
  React.useEffect(() => {
    const keepBackendAwake = () => {
      fetch(`${API_ENDPOINTS.BASE_URL}/api/health`)
        .catch(() => {
          // The keep-alive request is best effort and should not affect the UI.
        });
    };

    keepBackendAwake();
    const intervalId = window.setInterval(keepBackendAwake, 5 * 60 * 1000);

    return () => window.clearInterval(intervalId);
  }, []);

  return (
    <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <AppRoutes />
    </Router>
  );
}

// Everything inside the router. scripts/prerender.js renders this when the site is built.
export function AppRoutes() {
  return (
    <>
      <ScrollToTop />
      <ToastContainer position="top-right" autoClose={2000} hideProgressBar={false} newestOnTop closeOnClick pauseOnFocusLoss draggable pauseOnHover />
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/home" element={<Navigate to="/" replace />} />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/contact" element={<ContactUs />} />
          {/* Admin routes, also protected */}
          <Route
            path="/admin"
            element={
              <AdminRoute>
                <AdminDashboard />
              </AdminRoute>
            }
          />
          <Route
            path="/admin/list"
            element={
              <AdminRoute>
                <ListProducts />
              </AdminRoute>
            }
          />
          <Route
            path="/admin/edit"
            element={
              <AdminRoute>
                <EditItems />
              </AdminRoute>
            }
          />
          <Route
            path="/admin/add"
            element={
              <AdminRoute>
                <AddItems />
              </AdminRoute>
            }
          />
          <Route
            path="/admin/remove"
            element={
              <AdminRoute>
                <RemoveItems />
              </AdminRoute>
            }
          />
          <Route path="/category/:categorySlug" element={<CategoryPage />} />
          <Route path="/category/:categorySlug/:subcategorySlug" element={<CategoryProducts />} />
          <Route path="/category/:categorySlug/:subcategorySlug/:brandSlug" element={<BrandVariants />} />
          <Route path="/product/:productId" element={<ProductDetail />} />
          <Route path="*" element={<NotFound title="Page not found" text="Return to the catalog to continue browsing." />} />
        </Routes>
      </Layout>
    </>
  );
}

export default App;