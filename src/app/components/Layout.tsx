import { useState, useEffect } from 'react';
import { NavLink, Outlet, useNavigate, useLocation } from 'react-router';
import {
  LayoutDashboard,
  ClipboardList,
  BarChart3,
  Calendar,
  BookOpen,
  Bell,
  ChevronRight,
  User,
  LogOut,
  Menu,
  X,
  Sparkles,
  Bot,
} from 'lucide-react';
import { BispyBot } from './BispyBot';

const navItems = [
  { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/assessment', icon: ClipboardList, label: 'BSP Assessment' },
  { to: '/results', icon: BarChart3, label: 'Results' },
  { to: '/scheduling', icon: Calendar, label: 'Scheduling' },
  { to: '/micro-learning', icon: BookOpen, label: 'Micro-learning' },
];

export function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [botOpen, setBotOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  // Listen for custom event from other components
  useEffect(() => {
    const handler = () => setBotOpen(true);
    window.addEventListener('openBispy', handler);
    return () => window.removeEventListener('openBispy', handler);
  }, []);

  // Auto-open bot on results page after 2 seconds
  useEffect(() => {
    if (location.pathname === '/results') {
      const timer = setTimeout(() => setBotOpen(true), 2500);
      return () => clearTimeout(timer);
    }
  }, [location.pathname]);

  const handleLogout = () => {
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-30 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 h-full w-64 bg-white border-r border-slate-100 shadow-sm z-40 flex flex-col transition-transform duration-300 lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Logo */}
        <div className="flex items-center gap-3 px-6 py-5 border-b border-slate-100">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-600 to-indigo-800 flex items-center justify-center shadow-md">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <div>
            <p className="text-slate-800 font-semibold tracking-tight">BSP Platform</p>
            <p className="text-xs text-slate-400">Behavioral Assessment</p>
          </div>
          <button
            className="ml-auto lg:hidden text-slate-400 hover:text-slate-700"
            onClick={() => setSidebarOpen(false)}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 py-6 space-y-1">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group ${
                  isActive
                    ? 'bg-indigo-50 text-indigo-700'
                    : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800'
                }`
              }
              onClick={() => setSidebarOpen(false)}
            >
              {({ isActive }) => (
                <>
                  <item.icon
                    className={`w-5 h-5 ${isActive ? 'text-indigo-600' : 'text-slate-400 group-hover:text-slate-600'}`}
                  />
                  {item.label}
                  {isActive && <ChevronRight className="w-4 h-4 ml-auto text-indigo-400" />}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Bispy Bot CTA */}
        <div className="px-4 pb-4">
          <button
            onClick={() => setBotOpen(true)}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-indigo-700 text-white text-sm font-medium hover:from-indigo-700 hover:to-indigo-800 transition-all shadow-md"
          >
            <Bot className="w-5 h-5" />
            <div className="text-left">
              <p className="font-medium">Bispy Bot</p>
              <p className="text-xs text-indigo-200">AI Coach · Dr. Mlinarcik</p>
            </div>
          </button>
        </div>

        {/* Profile bottom */}
        <div className="px-4 pb-6 border-t border-slate-100 pt-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-indigo-400 to-indigo-600 flex items-center justify-center text-white text-sm font-semibold shadow">
              JD
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-slate-800 truncate">John Doe</p>
              <p className="text-xs text-slate-400 truncate">john@example.com</p>
            </div>
            <button
              onClick={handleLogout}
              className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition"
              title="Logout"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col min-h-screen lg:ml-64">
        {/* Top bar */}
        <header className="sticky top-0 z-20 bg-white border-b border-slate-100 shadow-sm">
          <div className="flex items-center justify-between px-6 py-4">
            <div className="flex items-center gap-4">
              <button
                className="lg:hidden p-2 rounded-lg text-slate-500 hover:bg-slate-100"
                onClick={() => setSidebarOpen(true)}
              >
                <Menu className="w-5 h-5" />
              </button>
              <div className="hidden lg:block">
                <p className="text-xs text-slate-400">Monday, April 6, 2026</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              {/* Notifications */}
              <div className="relative">
                <button
                  onClick={() => { setNotifOpen(!notifOpen); setProfileOpen(false); }}
                  className="p-2 rounded-xl text-slate-500 hover:bg-slate-100 relative transition"
                >
                  <Bell className="w-5 h-5" />
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-indigo-500 rounded-full" />
                </button>
                {notifOpen && (
                  <div className="absolute right-0 top-12 w-80 bg-white rounded-2xl shadow-xl border border-slate-100 p-4 z-50">
                    <p className="font-semibold text-slate-800 mb-3">Notifications</p>
                    {[
                      { icon: '🎯', title: 'Assessment Ready', desc: 'Your BSP Assessment is ready to take', time: '2h ago' },
                      { icon: '💡', title: 'New Insight', desc: 'Your behavioral report has been updated', time: '1d ago' },
                      { icon: '📅', title: 'Session Tomorrow', desc: 'Coaching session with Dr. Mlinarcik', time: '2d ago' },
                    ].map((n, i) => (
                      <div key={i} className="flex items-start gap-3 py-2.5 border-b border-slate-50 last:border-0">
                        <span className="text-xl">{n.icon}</span>
                        <div className="flex-1">
                          <p className="text-sm font-medium text-slate-800">{n.title}</p>
                          <p className="text-xs text-slate-500">{n.desc}</p>
                        </div>
                        <span className="text-xs text-slate-400 whitespace-nowrap">{n.time}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Profile */}
              <div className="relative">
                <button
                  onClick={() => { setProfileOpen(!profileOpen); setNotifOpen(false); }}
                  className="flex items-center gap-2 p-1.5 rounded-xl hover:bg-slate-100 transition"
                >
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-400 to-indigo-600 flex items-center justify-center text-white text-sm font-semibold">
                    JD
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-400 rotate-90" />
                </button>
                {profileOpen && (
                  <div className="absolute right-0 top-12 w-56 bg-white rounded-2xl shadow-xl border border-slate-100 p-2 z-50">
                    <div className="px-3 py-2 border-b border-slate-100 mb-1">
                      <p className="font-medium text-slate-800 text-sm">John Doe</p>
                      <p className="text-xs text-slate-500">john@example.com</p>
                    </div>
                    {[
                      { icon: User, label: 'My Profile' },
                      { icon: ClipboardList, label: 'My Assessments' },
                    ].map((item, i) => (
                      <button key={i} className="w-full flex items-center gap-2 px-3 py-2 text-sm text-slate-600 hover:bg-slate-50 rounded-xl transition">
                        <item.icon className="w-4 h-4 text-slate-400" />
                        {item.label}
                      </button>
                    ))}
                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center gap-2 px-3 py-2 text-sm text-red-500 hover:bg-red-50 rounded-xl transition mt-1"
                    >
                      <LogOut className="w-4 h-4" />
                      Sign out
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 p-6">
          <Outlet />
        </main>
      </div>

      {/* Bispy Bot floating widget */}
      <BispyBot open={botOpen} onToggle={() => setBotOpen(!botOpen)} />
    </div>
  );
}