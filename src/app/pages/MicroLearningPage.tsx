import { useState } from 'react';
import { Clock, BookOpen, Play, ChevronRight, Search, Filter } from 'lucide-react';
import { motion } from 'motion/react';

const modules = [
  { id: 1, title: 'Understanding Behavioral Flexibility', duration: '8 min', tag: 'High', category: 'Communication', icon: '🧠', completed: true, progress: 100 },
  { id: 2, title: 'How to Communicate With Every Behavioral Style', duration: '12 min', tag: 'High', category: 'Relationships', icon: '💬', completed: false, progress: 60 },
  { id: 3, title: 'Managing Stress With Self-Awareness', duration: '6 min', tag: 'Medium', category: 'Wellbeing', icon: '🌱', completed: false, progress: 0 },
  { id: 4, title: 'The Science Behind BSP Behavioral Types', duration: '15 min', tag: 'Medium', category: 'Research', icon: '🔬', completed: false, progress: 0 },
  { id: 5, title: 'Building Psychological Safety in Teams', duration: '10 min', tag: 'High', category: 'Leadership', icon: '🛡️', completed: true, progress: 100 },
  { id: 6, title: 'Conflict Resolution Across Behavioral Types', duration: '9 min', tag: 'Medium', category: 'Communication', icon: '🤝', completed: false, progress: 0 },
  { id: 7, title: 'Assertive Communication for Affiliates', duration: '7 min', tag: 'High', category: 'Growth', icon: '🎯', completed: false, progress: 20 },
  { id: 8, title: 'Decision-Making Under Pressure', duration: '11 min', tag: 'Medium', category: 'Productivity', icon: '⚡', completed: false, progress: 0 },
];

const categories = ['All', 'Communication', 'Relationships', 'Wellbeing', 'Research', 'Leadership', 'Growth', 'Productivity'];

export function MicroLearningPage() {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered = modules.filter((m) => {
    const matchSearch = m.title.toLowerCase().includes(search.toLowerCase());
    const matchCat = activeCategory === 'All' || m.category === activeCategory;
    return matchSearch && matchCat;
  });

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <div>
        <h1 className="text-slate-800 text-2xl mb-1">Micro-Learning</h1>
        <p className="text-slate-500 text-sm">Short, powerful lessons personalized to your behavioral profile</p>
      </div>

      {/* Progress bar */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
        <div className="flex items-center justify-between mb-3">
          <div>
            <p className="text-slate-800 font-semibold">Your Learning Progress</p>
            <p className="text-slate-400 text-xs mt-0.5">2 of 8 modules completed</p>
          </div>
          <span className="text-2xl font-semibold text-indigo-600">25%</span>
        </div>
        <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
          <div className="w-1/4 h-full bg-gradient-to-r from-indigo-500 to-emerald-500 rounded-full" />
        </div>
      </div>

      {/* Search & Filter */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="flex-1 relative">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search modules…"
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-700 text-sm outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-50 transition"
          />
        </div>
      </div>

      {/* Category tabs */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`flex-shrink-0 px-3.5 py-1.5 rounded-full text-xs font-medium transition-all ${
              activeCategory === cat
                ? 'bg-indigo-600 text-white shadow-md'
                : 'bg-white border border-slate-200 text-slate-600 hover:border-indigo-300'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Modules grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {filtered.map((module, i) => (
          <motion.div
            key={module.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 hover:shadow-md hover:border-indigo-100 transition-all cursor-pointer group"
          >
            <div className="flex items-start justify-between mb-3">
              <span className="text-3xl">{module.icon}</span>
              <div className="flex items-center gap-2">
                <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                  module.tag === 'High' ? 'bg-rose-100 text-rose-600' : 'bg-amber-100 text-amber-600'
                }`}>
                  {module.tag}
                </span>
                {module.completed && (
                  <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-100 text-emerald-600">
                    ✓ Done
                  </span>
                )}
              </div>
            </div>

            <h3 className="text-slate-800 text-sm font-semibold mb-2 leading-snug group-hover:text-indigo-700 transition">
              {module.title}
            </h3>

            <div className="flex items-center gap-3 text-xs text-slate-400 mb-3">
              <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{module.duration} read</span>
              <span className="flex items-center gap-1"><BookOpen className="w-3 h-3" />{module.category}</span>
            </div>

            {module.progress > 0 && !module.completed && (
              <div className="mb-3">
                <div className="flex justify-between text-xs text-slate-400 mb-1">
                  <span>Progress</span>
                  <span>{module.progress}%</span>
                </div>
                <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-indigo-400 rounded-full" style={{ width: `${module.progress}%` }} />
                </div>
              </div>
            )}

            <button className="flex items-center gap-1.5 text-xs text-indigo-600 font-medium mt-auto group-hover:gap-2.5 transition-all">
              {module.completed ? (
                <><ChevronRight className="w-3.5 h-3.5" /> Review</>
              ) : module.progress > 0 ? (
                <><Play className="w-3.5 h-3.5" /> Continue</>
              ) : (
                <><Play className="w-3.5 h-3.5" /> Start</>
              )}
            </button>
          </motion.div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-12">
          <p className="text-slate-400 text-sm">No modules found matching your search.</p>
        </div>
      )}
    </div>
  );
}
