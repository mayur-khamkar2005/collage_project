import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import Navbar from './components/shared/Navbar';
import LoadingSpinner from './components/shared/LoadingSpinner';
import ToastViewport from './components/shared/ToastViewport';
import Home from './pages/Home';
import ProductList from './pages/ProductList';
import CategoryProducts from './pages/CategoryProducts';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Login from './pages/Login';
import Register from './pages/Register';
import Orders from './pages/Orders';
import Wishlist from './pages/Wishlist';
import { authService } from './services/authService';
import { wishlistService } from './services/wishlistService';
import { clearWishlist, setWishlist } from './store/slices/wishlistSlice';
import { logout, setLoading, setUser } from './store/slices/authSlice';
import { toast } from './utils/toast';

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading } = useSelector((state) => state.auth);

  if (loading) {
    return <LoadingSpinner size="lg" message="Restoring your session..." />;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

const AdminRoute = ({ children }) => {
  const { isAuthenticated, user, loading } = useSelector((state) => state.auth);

  if (loading) {
    return <LoadingSpinner size="lg" message="Checking access..." />;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (user?.role !== 'admin') {
    return <Navigate to="/" replace />;
  }

  return children;
};

function App() {
  const dispatch = useDispatch();
  const { token, isAuthenticated, user } = useSelector((state) => state.auth);
  const { isLoaded: wishlistLoaded } = useSelector((state) => state.wishlist);

  useEffect(() => {
    if (!token || user) {
      return;
    }

    let cancelled = false;

    const restoreSession = async () => {
      dispatch(setLoading(true));

      try {
        const response = await authService.getMe();
        if (!cancelled) {
          dispatch(setUser(response.data));
        }
      } catch {
        if (!cancelled) {
          dispatch(logout());
          toast.error('Your session expired. Please sign in again.');
        }
      } finally {
        if (!cancelled) {
          dispatch(setLoading(false));
        }
      }
    };

    restoreSession();

    return () => {
      cancelled = true;
    };
  }, [dispatch, token, user]);

  useEffect(() => {
    if (!isAuthenticated) {
      if (wishlistLoaded) {
        dispatch(clearWishlist());
      }
      return;
    }

    if (wishlistLoaded) {
      return;
    }

    let cancelled = false;

    const loadWishlist = async () => {
      try {
        const response = await wishlistService.getWishlist();
        if (!cancelled) {
          dispatch(setWishlist(response.data));
        }
      } catch (error) {
        if (!cancelled && error.message !== 'Not authorized to access this route') {
          toast.error(error.message);
        }
      }
    };

    loadWishlist();

    return () => {
      cancelled = true;
    };
  }, [dispatch, isAuthenticated, wishlistLoaded]);

  return (
    <Router>
      <div className="min-h-screen bg-transparent text-slate-900">
        <Navbar />
        <main className="pb-16 pt-6">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<ProductList />} />
            <Route path="/categories/:slug" element={<CategoryProducts />} />
            <Route path="/products/:id" element={<ProductDetail />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route
              path="/wishlist"
              element={
                <ProtectedRoute>
                  <Wishlist />
                </ProtectedRoute>
              }
            />
            <Route
              path="/orders"
              element={
                <ProtectedRoute>
                  <Orders />
                </ProtectedRoute>
              }
            />
            <Route
              path="/checkout"
              element={
                <ProtectedRoute>
                  <Checkout />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin"
              element={
                <AdminRoute>
                  <div className="page-shell py-8">
                    <div className="surface-card px-8 py-12 text-center">
                      <span className="eyebrow">Admin access</span>
                      <h1 className="mt-4 text-4xl font-semibold tracking-tight text-slate-950">
                        Admin workspace is ready for expansion
                      </h1>
                      <p className="mx-auto mt-4 max-w-2xl text-slate-500">
                        The backend already supports admin product and order actions. This frontend
                        space is now a polished placeholder instead of a dead-end route, so admins
                        can land here safely while the full dashboard grows.
                      </p>
                    </div>
                  </div>
                </AdminRoute>
              }
            />
            <Route
              path="*"
              element={
                <div className="page-shell py-8">
                  <div className="surface-card px-8 py-16 text-center">
                    <p className="eyebrow">404</p>
                    <h1 className="mt-4 text-5xl font-semibold tracking-tight text-slate-950">
                      This page went missing
                    </h1>
                    <p className="mx-auto mt-4 max-w-xl text-slate-500">
                      The route you requested does not exist in the current storefront.
                    </p>
                    <Link to="/" className="btn-primary mt-8">
                      Back to home
                    </Link>
                  </div>
                </div>
              }
            />
          </Routes>
        </main>
        <ToastViewport />
      </div>
    </Router>
  );
}

export default App;
