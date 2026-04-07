import { useNavigate } from 'react-router';
import { useState, useCallback } from 'react';
import {
  ClipboardList, BarChart3, Calendar, Bot, TrendingUp, Clock, BookOpen,
  ChevronRight, Star, Zap, Target, Users, ArrowRight, Play, RefreshCw, Sparkles,
} from 'lucide-react';
import { CustomRadar } from '../components/CustomRadar';
import { motion, AnimatePresence } from 'motion/react';

const radarData = [
  { label: 'Control', value: 42 },
  { label: 'Affiliate', value: 78 },
  { label: 'Retreat', value: 55 },
  { label: 'Awareness', value: 61 },
];

const actionCards = [
  {
    icon: ClipboardList,
    label: 'Take Assessment',
    desc: '60 questions · ~10 min',
    to: '/assessment',
    gradient: 'from-indigo-500 to-indigo-700',
    badge: 'Start Now',
  },
  {
    icon: BarChart3,
    label: 'View Results',
    desc: 'Your behavioral profile',
    to: '/results',
    gradient: 'from-emerald-500 to-emerald-700',
    badge: 'Ready',
  },
  {
    icon: Calendar,
    label: 'Schedule Session',
    desc: 'Book with Dr. Mlinarcik',
    to: '/scheduling',
    gradient: 'from-violet-500 to-violet-700',
    badge: 'Available',
  },
  {
    icon: Bot,
    label: 'Bispy Bot',
    desc: 'AI Coach • Ask anything',
    to: '#bispy',
    gradient: 'from-rose-500 to-rose-700',
    badge: 'Online',
  },
];

const learningCards = [
  {
    title: 'Understanding Behavioral Flexibility',
    duration: '8 min read',
    tag: 'High',
    tagColor: 'bg-rose-100 text-rose-600',
    category: 'Communication',
    icon: '🧠',
  },
  {
    title: 'How to Communicate With Every Behavioral Style',
    duration: '12 min read',
    tag: 'High',
    tagColor: 'bg-rose-100 text-rose-600',
    category: 'Relationships',
    icon: '💬',
  },
  {
    title: 'Managing Stress With Self-Awareness',
    duration: '6 min read',
    tag: 'Medium',
    tagColor: 'bg-amber-100 text-amber-600',
    category: 'Wellbeing',
    icon: '🌱',
  },
  {
    title: 'The Science Behind BSP Behavioral Types',
    duration: '15 min read',
    tag: 'Medium',
    tagColor: 'bg-amber-100 text-amber-600',
    category: 'Research',
    icon: '🔬',
  },
];

const quotes = [
  {
    text: '"Awareness is the first step toward meaningful change."',
    author: 'BSP Insight',
    subtext: 'Recognizing your behavior patterns helps you respond more intentionally.',
    category: 'Self-awareness',
  },
  {
    text: '"Knowing yourself is the beginning of all wisdom."',
    author: 'Aristotle',
    subtext: 'Deep self-knowledge unlocks your ability to connect with others.',
    category: 'Self-awareness',
  },
  {
    text: '"Between stimulus and response there is a space. In that space is our power."',
    author: 'Viktor Frankl',
    subtext: 'Pause before reacting — that moment of choice defines your growth.',
    category: 'Emotional Intelligence',
  },
  {
    text: '"The greatest discovery is that a human being can alter their life by altering their attitude."',
    author: 'William James',
    subtext: 'Your behavioral flexibility is your greatest leadership asset.',
    category: 'Growth Mindset',
  },
  {
    text: '"Empathy is about finding echoes of another person in yourself."',
    author: 'Mohsin Hamid',
    subtext: 'Balance empathy with boundaries to lead with authenticity.',
    category: 'Communication',
  },
  {
    text: '"Leadership is not about being in charge. It is about taking care of those in your charge."',
    author: 'Simon Sinek',
    subtext: 'Great leaders adapt their style to the needs of their team.',
    category: 'Leadership',
  },
  {
    text: '"What lies behind us and what lies before us are tiny matters compared to what lies within us."',
    author: 'Ralph Waldo Emerson',
    subtext: 'Your inner behavioral patterns shape every external outcome.',
    category: 'Growth Mindset',
  },
];

export function DashboardPage() {
  const navigate = useNavigate();
  const [quoteIndex, setQuoteIndex] = useState(0);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const refreshQuote = useCallback(() => {
    setIsRefreshing(true);
    setTimeout(() => {
      setQuoteIndex((prev) => (prev + 1) % quotes.length);
      setIsRefreshing(false);
    }, 400);
  }, []);

  const currentQuote = quotes[quoteIndex];

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      {/* Welcome */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex items-start justify-between"
      >
        <div>
          <h1 className="text-slate-800 text-2xl mb-1">Welcome back, John Doe 👋</h1>
          <p className="text-slate-500 text-sm">Here's your behavioral growth overview for today.</p>
        </div>
        <div className="hidden md:flex items-center gap-2 px-4 py-2 bg-indigo-50 rounded-xl border border-indigo-100">
          <Zap className="w-4 h-4 text-indigo-600" />
          <span className="text-sm text-indigo-700 font-medium">Humanitarian Profile</span>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Main column */}
        <div className="xl:col-span-2 space-y-6">
          {/* Action Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {actionCards.map((card, i) => (
              <motion.button
                key={card.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                onClick={() => {
                  if (card.to === '#bispy') {
                    // trigger bispy bot - handled via layout
                    window.dispatchEvent(new CustomEvent('openBispy'));
                  } else {
                    navigate(card.to);
                  }
                }}
                className={`bg-gradient-to-br ${card.gradient} rounded-2xl p-4 text-left text-white shadow-md hover:shadow-lg hover:scale-[1.02] transition-all duration-200 group`}
              >
                <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center mb-3">
                  <card.icon className="w-5 h-5" />
                </div>
                <p className="font-semibold text-sm">{card.label}</p>
                <p className="text-white/70 text-xs mt-0.5">{card.desc}</p>
                <div className="mt-3 inline-flex items-center gap-1 bg-white/20 px-2 py-0.5 rounded-full">
                  <span className="w-1.5 h-1.5 bg-white rounded-full" />
                  <span className="text-xs">{card.badge}</span>
                </div>
              </motion.button>
            ))}
          </div>

          {/* Assessment Status */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-slate-800 font-semibold">Overall Assessments</h2>
                <p className="text-slate-400 text-xs mt-0.5">All assessments taken over time</p>
              </div>
              <span className="px-3 py-1 rounded-full bg-indigo-50 text-indigo-600 text-xs font-medium border border-indigo-100">
                5 Total
              </span>
            </div>

            {/* Timeline area chart */}
            {(() => {
              const assessments = [
                { month: 'Jun 2025', score: 62 },
                { month: 'Aug 2025', score: 68 },
                { month: 'Nov 2025', score: 71 },
                { month: 'Jan 2026', score: 76 },
                { month: 'Apr 2026', score: 82 },
              ];
              const w = 460;
              const h = 140;
              const px = 40;
              const py = 20;
              const chartW = w - px * 2;
              const chartH = h - py * 2;
              const minScore = 50;
              const maxScore = 100;
              const getX = (i: number) => px + (i / (assessments.length - 1)) * chartW;
              const getY = (score: number) => py + chartH - ((score - minScore) / (maxScore - minScore)) * chartH;
              const linePath = assessments.map((a, i) => `${i === 0 ? 'M' : 'L'}${getX(i)},${getY(a.score)}`).join(' ');
              const areaPath = `${linePath} L${getX(assessments.length - 1)},${h - py} L${getX(0)},${h - py} Z`;

              return (
                <div className="w-full overflow-hidden">
                  <svg width="100%" viewBox={`0 0 ${w} ${h + 20}`} className="text-xs">
                    {/* Grid lines */}
                    {[50, 60, 70, 80, 90, 100].map((val) => (
                      <g key={`grid-${val}`}>
                        <line x1={px} y1={getY(val)} x2={w - px} y2={getY(val)} stroke="#f1f5f9" strokeWidth={1} />
                        <text x={px - 6} y={getY(val) + 3} textAnchor="end" fill="#94a3b8" fontSize={9}>{val}</text>
                      </g>
                    ))}
                    {/* Area fill */}
                    <defs>
                      <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#6366f1" stopOpacity={0.2} />
                        <stop offset="100%" stopColor="#6366f1" stopOpacity={0.02} />
                      </linearGradient>
                    </defs>
                    <path d={areaPath} fill="url(#areaGrad)" />
                    {/* Line */}
                    <path d={linePath} fill="none" stroke="#6366f1" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" />
                    {/* Data points & labels */}
                    {assessments.map((a, i) => (
                      <g key={`pt-${i}`}>
                        <circle cx={getX(i)} cy={getY(a.score)} r={4} fill="#fff" stroke="#6366f1" strokeWidth={2.5} />
                        <text x={getX(i)} y={getY(a.score) - 10} textAnchor="middle" fill="#6366f1" fontSize={10} fontWeight={600}>{a.score}</text>
                        <text x={getX(i)} y={h - py + 14} textAnchor="middle" fill="#94a3b8" fontSize={9}>{a.month}</text>
                      </g>
                    ))}
                  </svg>
                </div>
              );
            })()}

            {/* Summary stats */}
            <div className="grid grid-cols-3 gap-3 mt-4">
              {[
                { label: 'First Score', value: '62', sub: 'Jun 2025', color: 'text-slate-600' },
                { label: 'Latest Score', value: '82', sub: 'Apr 2026', color: 'text-indigo-600' },
                { label: 'Improvement', value: '+20', sub: '32% growth', color: 'text-emerald-600' },
              ].map((s) => (
                <div key={s.label} className="bg-slate-50 rounded-xl p-3 text-center">
                  <p className={`text-lg font-semibold ${s.color}`}>{s.value}</p>
                  <p className="text-slate-500 text-[10px]">{s.label}</p>
                  <p className="text-slate-400 text-[10px]">{s.sub}</p>
                </div>
              ))}
            </div>

            <button
              onClick={() => navigate('/results')}
              className="mt-5 flex items-center gap-2 text-sm text-indigo-600 font-medium hover:gap-3 transition-all"
            >
              View Full Report <ArrowRight className="w-4 h-4" />
            </button>
          </motion.div>

          {/* Behavioral Profile Chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6"
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-slate-800 font-semibold">Behavioral Profile</h2>
                <p className="text-slate-400 text-xs mt-0.5">Your typical professional pattern</p>
              </div>
              <div className="flex items-center gap-1.5 px-3 py-1.5 bg-indigo-50 rounded-xl border border-indigo-100">
                <div className="w-2 h-2 bg-indigo-500 rounded-full" />
                <span className="text-xs text-indigo-600 font-medium">Humanitarian</span>
              </div>
            </div>

            <div className="w-full flex justify-center" style={{ maxWidth: '300px', maxHeight: '300px', margin: '0 auto' }}>
              <CustomRadar data={radarData} size={160} labelSize={8} />
            </div>

            <div className="grid grid-cols-4 gap-3 mt-4">
              {[
                { label: 'Control', value: 42, color: 'text-rose-600', bg: 'bg-rose-50' },
                { label: 'Affiliate', value: 78, color: 'text-emerald-600', bg: 'bg-emerald-50' },
                { label: 'Retreat', value: 55, color: 'text-slate-600', bg: 'bg-slate-100' },
                { label: 'Awareness', value: 61, color: 'text-blue-600', bg: 'bg-blue-50' },
              ].map((d) => (
                <div key={d.label} className={`${d.bg} rounded-xl p-3 text-center`}>
                  <p className={`text-xl font-semibold ${d.color}`}>{d.value}</p>
                  <p className="text-slate-500 text-xs">{d.label}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Recommended Learning */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-slate-800 font-semibold">Recommended Learning</h2>
              <button
                onClick={() => navigate('/micro-learning')}
                className="text-xs text-indigo-600 hover:underline flex items-center gap-1"
              >
                View all <ChevronRight className="w-3 h-3" />
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {learningCards.map((card) => (
                <div
                  key={card.title}
                  className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 hover:shadow-md hover:border-indigo-100 transition-all cursor-pointer group"
                >
                  <div className="flex items-start justify-between mb-3">
                    <span className="text-2xl">{card.icon}</span>
                    <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${card.tagColor}`}>
                      {card.tag}
                    </span>
                  </div>
                  <h3 className="text-slate-800 text-sm font-medium leading-snug mb-2 group-hover:text-indigo-700 transition">
                    {card.title}
                  </h3>
                  <div className="flex items-center gap-3 text-xs text-slate-400">
                    <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{card.duration}</span>
                    <span className="flex items-center gap-1"><BookOpen className="w-3 h-3" />{card.category}</span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Right Panel */}
        <div className="space-y-6">
          {/* Growth Spark */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            whileHover={{ y: -2 }}
            className="bg-gradient-to-br from-indigo-700 via-indigo-800 to-indigo-900 rounded-2xl p-6 text-white relative overflow-hidden cursor-default"
          >
            {/* Decorative elements */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -translate-y-8 translate-x-8" />
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/5 rounded-full translate-y-8 -translate-x-8" />
            <div className="absolute top-1/2 right-1/4 w-16 h-16 bg-white/[0.03] rounded-full" />

            <div className="relative">
              {/* Header */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-yellow-400/20 flex items-center justify-center">
                    <Sparkles className="w-3.5 h-3.5 text-yellow-300" />
                  </div>
                  <span className="text-white/90 text-xs font-semibold tracking-wide uppercase">Growth Spark</span>
                </div>
                <button
                  onClick={refreshQuote}
                  disabled={isRefreshing}
                  className="w-7 h-7 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center transition-all duration-200 group"
                  title="New quote"
                >
                  <RefreshCw className={`w-3.5 h-3.5 text-indigo-200 group-hover:text-white transition ${isRefreshing ? 'animate-spin' : ''}`} />
                </button>
              </div>

              {/* Category badge */}
              <div className="mb-3">
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/10 text-indigo-200 text-[10px] font-medium">
                  <Star className="w-2.5 h-2.5 text-yellow-300 fill-yellow-300" />
                  {currentQuote.category}
                </span>
              </div>

              {/* Quote with AnimatePresence */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={quoteIndex}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.35 }}
                >
                  <p className="text-white/95 leading-relaxed italic text-sm mb-2">
                    {currentQuote.text}
                  </p>
                  <p className="text-indigo-300/80 text-xs leading-relaxed mb-3">
                    {currentQuote.subtext}
                  </p>
                  <p className="text-indigo-300 text-xs font-medium">— {currentQuote.author}</p>
                </motion.div>
              </AnimatePresence>

              {/* Dot indicators */}
              <div className="flex items-center gap-1.5 mt-4">
                {quotes.map((_, i) => (
                  <button
                    key={`dot-${i}`}
                    onClick={() => { setQuoteIndex(i); }}
                    className={`h-1 rounded-full transition-all duration-300 ${i === quoteIndex ? 'w-4 bg-yellow-300' : 'w-1 bg-white/20 hover:bg-white/40'}`}
                  />
                ))}
              </div>
            </div>
          </motion.div>

          {/* Progress Tracking */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6"
          >
            <h3 className="text-slate-800 font-semibold mb-4">Your Progress</h3>
            <div className="space-y-4">
              {[
                { icon: ClipboardList, label: 'Modules Completed', value: '3/5', pct: 60, color: 'bg-indigo-500' },
                { icon: Users, label: 'Sessions Attended', value: '2 sessions', pct: 40, color: 'bg-violet-500' },
                { icon: Clock, label: 'Learning Hours', value: '4.5 hrs', pct: 45, color: 'bg-emerald-500' },
                { icon: Target, label: 'Goals Achieved', value: '7/10', pct: 70, color: 'bg-amber-500' },
              ].map((item) => (
                <div key={item.label}>
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <div className="flex items-center gap-1.5">
                      <item.icon className="w-3.5 h-3.5 text-slate-400" />
                      <span className="text-slate-600">{item.label}</span>
                    </div>
                    <span className="font-medium text-slate-700">{item.value}</span>
                  </div>
                  <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                    <div className={`h-full ${item.color} rounded-full`} style={{ width: `${item.pct}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Upcoming Session */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6"
          >
            <h3 className="text-slate-800 font-semibold mb-4">Upcoming Session</h3>
            <div className="bg-indigo-50 rounded-xl p-4 border border-indigo-100">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center text-white text-sm font-semibold">
                  JM
                </div>
                <div>
                  <p className="text-slate-800 text-sm font-medium">Dr. John Mlinarcik</p>
                  <p className="text-slate-500 text-xs">BSP Behavioral Coach</p>
                </div>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-600 mb-3">
                <Calendar className="w-3.5 h-3.5 text-indigo-500" />
                <span>April 10, 2026 • 2:00 PM EST</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-600 mb-4">
                <Play className="w-3.5 h-3.5 text-indigo-500" />
                <span>Video Call • 60 minutes</span>
              </div>
              <button
                onClick={() => navigate('/scheduling')}
                className="w-full flex items-center justify-center gap-2 bg-indigo-600 text-white text-xs font-medium py-2.5 rounded-xl hover:bg-indigo-700 transition"
              >
                Join Session <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </motion.div>

          {/* Quick Actions */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6"
          >
            <h3 className="text-slate-800 font-semibold mb-4">Quick Actions</h3>
            <div className="space-y-2">
              {[
                { label: 'Download My Report', icon: BarChart3, onClick: () => navigate('/results') },
                { label: 'Retake Assessment', icon: ClipboardList, onClick: () => navigate('/assessment') },
                { label: 'View Learning Path', icon: BookOpen, onClick: () => navigate('/micro-learning') },
                { label: 'Schedule Coaching', icon: Calendar, onClick: () => navigate('/scheduling') },
              ].map((action) => (
                <button
                  key={action.label}
                  onClick={action.onClick}
                  className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-slate-50 transition text-left text-sm text-slate-600 group"
                >
                  <div className="w-8 h-8 rounded-lg bg-slate-100 group-hover:bg-indigo-100 flex items-center justify-center transition">
                    <action.icon className="w-4 h-4 text-slate-500 group-hover:text-indigo-600 transition" />
                  </div>
                  {action.label}
                  <ChevronRight className="w-4 h-4 ml-auto text-slate-300 group-hover:text-indigo-400 transition" />
                </button>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}