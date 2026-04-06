import { createElement, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { HeartHandshake, PackageCheck, Sparkles } from 'lucide-react';
import { setCredentials } from '../store/slices/authSlice';
import { authService } from '../services/authService';
import { toast } from '../utils/toast';

const registerHighlights = [
  {
    icon: Sparkles,
    title: 'Save your favorites',
    description: 'Keep products, checkout details, and your bag in one account.'
  },
  {
    icon: PackageCheck,
    title: 'Track every order',
    description: 'See past purchases and delivery updates in one place.'
  },
  {
    icon: HeartHandshake,
    title: 'Shop faster next time',
    description: 'Your account makes checkout and repeat orders much easier.'
  }
];

const Register = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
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

    if (formData.password !== formData.confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }

    if (formData.password.length < 6) {
      toast.error('Password must be at least 6 characters');
      return;
    }

    setLoading(true);

    try {
      const { confirmPassword: _confirmPassword, ...registerData } = formData;
      const response = await authService.register(registerData);
      dispatch(setCredentials(response.data));
      toast.success('Registration successful');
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
        <div className="grid lg:grid-cols-[0.85fr_1.15fr]">
          <div className="bg-gradient-to-br from-primary-600 via-sky-500 to-slate-950 px-8 py-10 text-white md:px-10 md:py-12">
            <span className="inline-flex rounded-full border border-white/30 px-3 py-1 text-xs uppercase tracking-[0.24em] text-white/80">
              Create account
            </span>
            <h1 className="mt-5 text-4xl font-semibold tracking-tight">Create your account and start shopping.</h1>
            <p className="mt-4 max-w-md text-white/80">
              Save your details, keep track of orders, and come back to your favorites anytime.
            </p>

            <div className="mt-8 space-y-4">
              {registerHighlights.map(({ icon: Icon, title, description }) => (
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
                      <p className="mt-2 text-sm leading-6 text-white/75">{description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="px-8 py-10 md:px-10 md:py-12">
            <h2 className="text-3xl font-semibold tracking-tight text-slate-950">Register</h2>
            <p className="mt-3 text-slate-500">Set up your account in just a few quick steps.</p>

            <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
              <div>
                <label htmlFor="name" className="mb-2 block text-sm font-medium text-slate-700">
                  Full name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="field"
                  placeholder="Enter your name"
                />
              </div>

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

              <div className="grid gap-5 md:grid-cols-2">
                <div>
                  <label htmlFor="password" className="mb-2 block text-sm font-medium text-slate-700">
                    Password
                  </label>
                  <input
                    id="password"
                    name="password"
                    type="password"
                    autoComplete="new-password"
                    required
                    value={formData.password}
                    onChange={handleChange}
                    className="field"
                    placeholder="Create a password"
                  />
                </div>

                <div>
                  <label htmlFor="confirmPassword" className="mb-2 block text-sm font-medium text-slate-700">
                    Confirm password
                  </label>
                  <input
                    id="confirmPassword"
                    name="confirmPassword"
                    type="password"
                    autoComplete="new-password"
                    required
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    className="field"
                    placeholder="Confirm password"
                  />
                </div>
              </div>

              <button type="submit" disabled={loading} className="btn-primary w-full">
                {loading ? 'Creating account...' : 'Create account'}
              </button>
            </form>

            <p className="mt-6 text-sm text-slate-500">
              Already have an account?{' '}
              <Link to="/login" className="font-semibold text-primary-700 hover:text-primary-800">
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
