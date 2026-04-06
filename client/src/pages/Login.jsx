import { createElement, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { Clock3, ShieldCheck, Sparkles } from 'lucide-react';
import { setCredentials } from '../store/slices/authSlice';
import { authService } from '../services/authService';
import { toast } from '../utils/toast';

const loginHighlights = [
  {
    icon: ShieldCheck,
    title: 'Your saved bag',
    description: 'Pick up where you left off with your bag, wishlist, and past orders.'
  },
  {
    icon: Sparkles,
    title: 'Faster checkout',
    description: 'Sign in once and move through checkout without starting over.'
  },
  {
    icon: Clock3,
    title: 'Easy return visits',
    description: 'Come back anytime and your account is ready when you are.'
  }
];

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (event) => {
    setFormData((currentFormData) => ({
      ...currentFormData,
      [event.target.name]: event.target.value
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);

    try {
      const response = await authService.login(formData);
      dispatch(setCredentials(response.data));
      toast.success('Login successful');
      navigate('/');
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-shell py-8">
      <div className="surface-card overflow-hidden">
        <div className="grid lg:grid-cols-[0.9fr_1.1fr]">
          <div className="bg-gradient-to-br from-slate-950 via-slate-900 to-primary-700 px-8 py-10 text-white md:px-10 md:py-12">
            <span className="inline-flex rounded-full border border-white/20 px-3 py-1 text-xs uppercase tracking-[0.24em] text-white/70">
              Welcome back
            </span>
            <h1 className="mt-5 text-4xl font-semibold tracking-tight">Sign in to see your saved bag and orders.</h1>
            <p className="mt-4 max-w-md text-white/70">
              Pick up where you left off with your wishlist, bag, and checkout details in one place.
            </p>

            <div className="mt-8 space-y-4">
              {loginHighlights.map(({ icon: Icon, title, description }) => (
                <div
                  key={title}
                  className="rounded-[24px] border border-white/10 bg-white/10 px-4 py-4 backdrop-blur"
                >
                  <div className="flex items-start gap-3">
                    <div className="rounded-2xl bg-white/10 p-3 text-white">
                      {createElement(Icon, { size: 18 })}
                    </div>
                    <div>
                      <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-white/85">
                        {title}
                      </h2>
                      <p className="mt-2 text-sm leading-6 text-white/70">{description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="px-8 py-10 md:px-10 md:py-12">
            <h2 className="text-3xl font-semibold tracking-tight text-slate-950">Login</h2>
            <p className="mt-3 text-slate-500">Enter your email and password to continue shopping.</p>

            <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
              <div>
                <label htmlFor="email" className="mb-2 block text-sm font-medium text-slate-700">
                  Email address
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="field"
                  placeholder="you@example.com"
                />
              </div>

              <div>
                <label htmlFor="password" className="mb-2 block text-sm font-medium text-slate-700">
                  Password
                </label>
                <input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="current-password"
                  required
                  value={formData.password}
                  onChange={handleChange}
                  className="field"
                  placeholder="Enter your password"
                />
              </div>

              <button type="submit" disabled={loading} className="btn-primary w-full">
                {loading ? 'Signing in...' : 'Sign in'}
              </button>
            </form>

            <p className="mt-6 text-sm text-slate-500">
              New to ShopHub?{' '}
              <Link to="/register" className="font-semibold text-primary-700 hover:text-primary-800">
                Create an account
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
