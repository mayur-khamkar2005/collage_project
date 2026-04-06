import { Link, NavLink, useNavigate } from 'react-router-dom';
import { ShoppingCart, Menu, X, Heart } from 'lucide-react';
import { useSelector, useDispatch } from 'react-redux';
import { useState } from 'react';
import { clearWishlist } from '../../store/slices/wishlistSlice';
import { logout } from '../../store/slices/authSlice';
import { toast } from '../../utils/toast';

const navItemClassName = ({ isActive }) =>
  `rounded-full px-4 py-2 text-sm font-medium transition ${
    isActive
      ? 'bg-white text-primary-700 shadow-sm shadow-slate-900/5'
      : 'text-slate-600 hover:bg-white/80 hover:text-slate-900'
  }`;

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { isAuthenticated, user } = useSelector((state) => state.auth);
  const { itemCount } = useSelector((state) => state.cart);
  const { items: wishlistItems } = useSelector((state) => state.wishlist);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    dispatch(clearWishlist());
    toast.success('Logged out successfully');
    navigate('/');
  };

  const wishlistHref = isAuthenticated ? '/wishlist' : '/login';

  return (
    <header className="sticky top-0 z-50 border-b border-white/60 bg-white/70 backdrop-blur-2xl">
      <div className="page-shell">
        <div className="flex min-h-20 items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-slate-950 via-slate-900 to-primary-700 text-lg font-bold text-white shadow-lg shadow-slate-900/15">
              S
            </div>
            <div>
              <p className="text-lg font-semibold tracking-tight text-slate-950">ShopHub</p>
              <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Daily essentials</p>
            </div>
          </Link>

          <nav className="hidden items-center gap-2 rounded-full border border-white/80 bg-white/65 px-2 py-2 shadow-sm shadow-slate-900/5 lg:flex">
            <NavLink to="/" className={navItemClassName}>
              Home
            </NavLink>
            <NavLink to="/products" className={navItemClassName}>
              Products
            </NavLink>
            <NavLink to={wishlistHref} className={navItemClassName}>
              Wishlist
            </NavLink>
            {isAuthenticated ? (
              <>
                <NavLink to="/orders" className={navItemClassName}>
                  Orders
                </NavLink>
                {user?.role === 'admin' && (
                  <NavLink to="/admin" className={navItemClassName}>
                    Admin
                  </NavLink>
                )}
                <button
                  type="button"
                  onClick={handleLogout}
                  className="rounded-full px-4 py-2 text-sm font-medium text-slate-600 transition hover:bg-white hover:text-slate-900"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <NavLink to="/login" className={navItemClassName}>
                  Login
                </NavLink>
                <Link to="/register" className="btn-primary">
                  Create Account
                </Link>
              </>
            )}
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <Link
              to={wishlistHref}
              className="relative rounded-full border border-white/80 bg-white/85 p-3 text-slate-600 shadow-sm shadow-slate-900/5 transition hover:-translate-y-0.5 hover:border-primary-200 hover:text-primary-700"
              aria-label="Wishlist"
            >
              <Heart size={20} />
              {isAuthenticated && wishlistItems.length > 0 && (
                <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-primary-600 px-1 text-[10px] font-semibold text-white">
                  {wishlistItems.length}
                </span>
              )}
            </Link>

            <Link
              to="/cart"
              className="relative rounded-full border border-white/80 bg-white/85 p-3 text-slate-600 shadow-sm shadow-slate-900/5 transition hover:-translate-y-0.5 hover:border-primary-200 hover:text-primary-700"
              aria-label="Cart"
            >
              <ShoppingCart size={20} />
              {itemCount > 0 && (
                <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-slate-950 px-1 text-[10px] font-semibold text-white">
                  {itemCount}
                </span>
              )}
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setIsOpen((current) => !current)}
            className="rounded-full border border-white/80 bg-white/85 p-3 text-slate-600 shadow-sm shadow-slate-900/5 transition hover:border-primary-200 hover:text-primary-700 lg:hidden"
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="border-t border-slate-200/80 bg-white/95 backdrop-blur lg:hidden">
          <div className="page-shell py-4">
            <div className="surface-card p-4">
              <div className="mb-4 rounded-[24px] bg-gradient-to-r from-slate-950 via-slate-900 to-primary-700 px-4 py-4 text-white">
                <p className="text-sm text-white/70">Signed in as</p>
                <p className="font-semibold">{isAuthenticated ? user?.name ?? 'Member' : 'Guest'}</p>
              </div>

              <div className="space-y-2">
                <Link
                  to="/"
                  className="block rounded-2xl px-4 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-100"
                  onClick={() => setIsOpen(false)}
                >
                  Home
                </Link>
                <Link
                  to={wishlistHref}
                  className="block rounded-2xl px-4 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-100"
                  onClick={() => setIsOpen(false)}
                >
                  Wishlist {isAuthenticated ? `(${wishlistItems.length})` : ''}
                </Link>
                <Link
                  to="/products"
                  className="block rounded-2xl px-4 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-100"
                  onClick={() => setIsOpen(false)}
                >
                  Products
                </Link>

                {isAuthenticated ? (
                  <>
                    <Link
                      to="/orders"
                      className="block rounded-2xl px-4 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-100"
                      onClick={() => setIsOpen(false)}
                    >
                      Orders
                    </Link>
                    {user?.role === 'admin' && (
                      <Link
                        to="/admin"
                        className="block rounded-2xl px-4 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-100"
                        onClick={() => setIsOpen(false)}
                      >
                        Admin
                      </Link>
                    )}
                    <button
                      onClick={() => {
                        setIsOpen(false);
                        handleLogout();
                      }}
                      className="block w-full rounded-2xl px-4 py-3 text-left text-sm font-medium text-red-600 transition hover:bg-red-50"
                    >
                      Logout
                    </button>
                  </>
                ) : (
                  <>
                    <Link
                      to="/login"
                      className="block rounded-2xl px-4 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-100"
                      onClick={() => setIsOpen(false)}
                    >
                      Login
                    </Link>
                    <Link
                      to="/register"
                      className="block rounded-2xl bg-primary-600 px-4 py-3 text-sm font-medium text-white transition hover:bg-primary-700"
                      onClick={() => setIsOpen(false)}
                    >
                      Create Account
                    </Link>
                  </>
                )}

                <Link
                  to="/cart"
                  className="flex items-center gap-2 rounded-2xl px-4 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-100"
                  onClick={() => setIsOpen(false)}
                >
                  <ShoppingCart size={18} />
                  Cart ({itemCount})
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
