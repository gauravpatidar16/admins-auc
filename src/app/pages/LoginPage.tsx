import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { Eye, EyeOff, Sparkles, AlertCircle, CheckCircle, Loader2, ArrowRight, Zap } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { BehavioralNodes } from '../components/BehavioralNodes';

const MOTIVATIONAL_LINES = [
  'Continue your assessment journey',
  'Discover your behavioral patterns',
  'Unlock deeper self-awareness',
  'Understand how you lead and connect',
];

export function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const [forgotMode, setForgotMode] = useState(false);
  const [forgotSent, setForgotSent] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [motivationalIndex, setMotivationalIndex] = useState(0);

  const handleAutoFill = () => {
    setEmail('john.doe@example.com');
    setPassword('password123');
    setErrors({});
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setMotivationalIndex((i) => (i + 1) % MOTIVATIONAL_LINES.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const validate = () => {
    const errs: typeof errors = {};
    if (!email) errs.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errs.email = 'Please enter a valid email';
    if (!forgotMode && !password) errs.password = 'Password is required';
    else if (!forgotMode && password.length < 6) errs.password = 'Password must be at least 6 characters';
    return errs;
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setErrors({});
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1800));
    setLoading(false);
    setSuccess(true);
    await new Promise((r) => setTimeout(r, 800));
    navigate('/dashboard');
  };

  const handleForgot = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) { setErrors({ email: 'Enter your email to reset password' }); return; }
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    setForgotSent(true);
  };

  const handleGoogle = async () => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1500));
    setLoading(false);
    setSuccess(true);
    await new Promise((r) => setTimeout(r, 800));
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen flex bg-slate-50">
      {/* Left Panel — Interactive Behavioral Nodes */}
      <div className="hidden lg:flex lg:w-[60%] relative overflow-hidden bg-gradient-to-br from-indigo-950 via-indigo-900 to-slate-900">
        <BehavioralNodes />
        {/* Overlay content */}
        <div className="relative z-10 flex flex-col justify-between p-12 w-full pointer-events-none">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/15 backdrop-blur-sm flex items-center justify-center border border-white/10">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <span className="text-white/90 text-lg">BSP Platform</span>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="max-w-sm"
          >
            <h1 className="text-4xl text-white/95 leading-tight mb-3">
              Map your<br />
              <span className="text-indigo-300">behavioral</span><br />
              intelligence.
            </h1>
            <p className="text-indigo-200/70 text-sm">
              Hover over the nodes to explore how behavior clusters connect.
            </p>
          </motion.div>

          <p className="text-indigo-400/60 text-xs">© 2026 BSP Platform</p>
        </div>
      </div>

      {/* Right Panel — Minimal Login Form */}
      <div className="flex-1 flex items-center justify-center px-6 py-12">
        <motion.div
          initial={{ opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-sm"
        >
          {/* Mobile logo */}
          <div className="flex items-center gap-3 mb-10 lg:hidden">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-600 to-indigo-800 flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <span className="text-slate-800">BSP Platform</span>
          </div>

          <AnimatePresence mode="wait">
            {success ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-16"
              >
                <div className="w-14 h-14 rounded-full bg-emerald-100 flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="w-7 h-7 text-emerald-600" />
                </div>
                <h2 className="text-slate-800 text-xl mb-1">Welcome back!</h2>
                <p className="text-slate-400 text-sm">Redirecting to your dashboard…</p>
                <Loader2 className="w-4 h-4 text-indigo-500 animate-spin mx-auto mt-4" />
              </motion.div>
            ) : forgotMode ? (
              <motion.div key="forgot" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <h2 className="text-slate-800 text-xl mb-1">Reset Password</h2>
                <p className="text-slate-400 text-sm mb-6">We'll send you a reset link.</p>
                {forgotSent ? (
                  <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-6 text-center">
                    <CheckCircle className="w-7 h-7 text-emerald-600 mx-auto mb-3" />
                    <p className="text-emerald-800 text-sm">Reset link sent!</p>
                    <p className="text-emerald-600 text-xs mt-1">Check your email for instructions.</p>
                    <button onClick={() => { setForgotMode(false); setForgotSent(false); }} className="mt-4 text-xs text-indigo-600 hover:underline">
                      Back to login
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleForgot} className="space-y-4">
                    <div>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => { setEmail(e.target.value); setErrors({}); }}
                        placeholder="Email address"
                        className={`w-full px-4 py-3 rounded-xl border bg-white text-slate-800 placeholder-slate-400 outline-none transition text-sm ${
                          errors.email ? 'border-red-300 focus:ring-2 focus:ring-red-100' : 'border-slate-200 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-50'
                        }`}
                      />
                      {errors.email && <p className="text-red-500 text-xs mt-1.5 flex items-center gap-1"><AlertCircle className="w-3 h-3" />{errors.email}</p>}
                    </div>
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full bg-indigo-600 text-white py-3 rounded-xl hover:bg-indigo-700 disabled:opacity-60 flex items-center justify-center gap-2 transition text-sm"
                    >
                      {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Send Reset Link'}
                    </button>
                    <button type="button" onClick={() => setForgotMode(false)} className="w-full text-xs text-slate-400 hover:text-slate-600 transition">
                      Back to login
                    </button>
                  </form>
                )}
              </motion.div>
            ) : (
              <motion.div key="login" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <h2 className="text-slate-800 text-2xl mb-1">Welcome back</h2>
                <div className="h-5 mb-8 overflow-hidden">
                  <AnimatePresence mode="wait">
                    <motion.p
                      key={motivationalIndex}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.3 }}
                      className="text-slate-400 text-sm"
                    >
                      {MOTIVATIONAL_LINES[motivationalIndex]}
                    </motion.p>
                  </AnimatePresence>
                </div>

                {/* Google SSO */}
                <button
                  onClick={handleGoogle}
                  disabled={loading}
                  className="w-full flex items-center justify-center gap-3 px-4 py-3 rounded-xl border border-slate-200 bg-white text-slate-700 text-sm hover:bg-slate-50 hover:border-slate-300 hover:shadow-sm transition disabled:opacity-60"
                >
                  <svg className="w-5 h-5" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                  </svg>
                  Continue with Google
                </button>

                <div className="flex items-center gap-4 my-6">
                  <div className="flex-1 h-px bg-slate-200" />
                  <span className="text-slate-300 text-xs">or</span>
                  <div className="flex-1 h-px bg-slate-200" />
                </div>

                <form onSubmit={handleLogin} className="space-y-4">
                  {/* Auto-fill button */}
                  <button
                    type="button"
                    onClick={handleAutoFill}
                    className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-dashed border-indigo-300 bg-indigo-50 text-indigo-600 text-xs hover:bg-indigo-100 hover:border-indigo-400 transition"
                  >
                    <Zap className="w-3.5 h-3.5" />
                    Quick fill demo credentials
                  </button>

                  <div>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => { setEmail(e.target.value); setErrors((p) => ({ ...p, email: undefined })); }}
                      placeholder="Email address"
                      className={`w-full px-4 py-3 rounded-xl border bg-white text-slate-800 placeholder-slate-400 outline-none transition text-sm ${
                        errors.email ? 'border-red-300 focus:ring-2 focus:ring-red-100' : 'border-slate-200 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-50'
                      }`}
                    />
                    {errors.email && <p className="text-red-500 text-xs mt-1.5 flex items-center gap-1"><AlertCircle className="w-3 h-3" />{errors.email}</p>}
                  </div>

                  <div>
                    <div className="relative">
                      <input
                        type={showPassword ? 'text' : 'password'}
                        value={password}
                        onChange={(e) => { setPassword(e.target.value); setErrors((p) => ({ ...p, password: undefined })); }}
                        placeholder="Password"
                        className={`w-full px-4 py-3 pr-11 rounded-xl border bg-white text-slate-800 placeholder-slate-400 outline-none transition text-sm ${
                          errors.password ? 'border-red-300 focus:ring-2 focus:ring-red-100' : 'border-slate-200 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-50'
                        }`}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-600"
                      >
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                    {errors.password && <p className="text-red-500 text-xs mt-1.5 flex items-center gap-1"><AlertCircle className="w-3 h-3" />{errors.password}</p>}
                  </div>

                  {/* Remember me + Forgot */}
                  <div className="flex items-center justify-between">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <button
                        type="button"
                        onClick={() => setRememberMe(!rememberMe)}
                        className={`w-4 h-4 rounded border transition flex items-center justify-center ${
                          rememberMe ? 'bg-indigo-600 border-indigo-600' : 'border-slate-300 bg-white'
                        }`}
                      >
                        {rememberMe && (
                          <svg className="w-2.5 h-2.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                          </svg>
                        )}
                      </button>
                      <span className="text-xs text-slate-500">Remember me</span>
                    </label>
                    <button type="button" onClick={() => setForgotMode(true)} className="text-xs text-indigo-600 hover:underline">
                      Forgot password?
                    </button>
                  </div>

                  <button
                    type="submit"
                    disabled={loading || success}
                    className="w-full bg-gradient-to-r from-indigo-600 to-indigo-700 text-white py-3 rounded-xl hover:from-indigo-700 hover:to-indigo-800 hover:shadow-lg disabled:opacity-60 flex items-center justify-center gap-2 transition-all text-sm"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Signing you in…
                      </>
                    ) : (
                      <>
                        Login
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>

                <p className="text-center text-slate-400 text-xs mt-6">
                  Don't have an account?{' '}
                  <button className="text-indigo-600 hover:underline">Create one free</button>
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}