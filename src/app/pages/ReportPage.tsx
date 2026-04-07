import { useState } from 'react';
import { useNavigate } from 'react-router';
import {
  Download, Share2, Printer, ChevronDown, ChevronUp,
  ArrowRight, Calendar, Users, TrendingUp, AlertTriangle,
  Heart, Zap, Target, MessageSquare, Star,
} from 'lucide-react';
import { motion } from 'motion/react';
import { reportData } from '../data/reportData';
import { CustomRadar } from '../components/CustomRadar';

const dimensionColors = {
  control: '#ef4444',
  affiliate: '#10b981',
  retreat: '#6b7280',
  awareness: '#3b82f6',
};

type SectionKey = keyof typeof reportData.deepDive;

function QuadrantCard({ quadrant }: { quadrant: typeof reportData.quadrants[0] }) {
  const [expanded, setExpanded] = useState(false);
  const deepDive = reportData.deepDive[quadrant.id as SectionKey];
  const radarData = [
    { label: 'Control', value: quadrant.scores.control },
    { label: 'Affiliate', value: quadrant.scores.affiliate },
    { label: 'Retreat', value: quadrant.scores.retreat },
    { label: 'Awareness', value: quadrant.scores.awareness },
  ];

  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
      <div
        className="p-6 cursor-pointer hover:bg-slate-50 transition"
        onClick={() => setExpanded(!expanded)}
      >
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center text-white text-xs font-bold"
              style={{ backgroundColor: quadrant.color }}
            >
              {quadrant.shortCode}
            </div>
            <div>
              <p className="text-slate-800 font-semibold">{quadrant.title}</p>
              <p className="text-xs" style={{ color: quadrant.color }}>Primary Type: {quadrant.type}</p>
            </div>
          </div>
          {expanded ? <ChevronUp className="w-5 h-5 text-slate-400" /> : <ChevronDown className="w-5 h-5 text-slate-400" />}
        </div>

        <div className="grid grid-cols-2 gap-4">
          {/* Mini radar */}
          <div className="h-[120px]">
            <CustomRadar data={radarData} size={140} color={quadrant.color} labelSize={9} />
          </div>

          {/* Score bars */}
          <div className="space-y-2">
            {Object.entries(quadrant.scores).map(([key, val]) => (
              <div key={key}>
                <div className="flex justify-between text-xs mb-0.5">
                  <span className="text-slate-500 capitalize">{key}</span>
                  <span className="text-slate-600 font-medium">{val}</span>
                </div>
                <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all"
                    style={{
                      width: `${val}%`,
                      backgroundColor: dimensionColors[key as keyof typeof dimensionColors],
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {expanded && deepDive && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="border-t border-slate-100 p-6 space-y-5"
        >
          <p className="text-slate-600 text-sm leading-relaxed">{deepDive.description}</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {deepDive.strengths.length > 0 && (
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Zap className="w-4 h-4 text-emerald-600" />
                  <span className="text-sm font-semibold text-slate-800">Strengths</span>
                </div>
                <ul className="space-y-1.5">
                  {deepDive.strengths.map((s) => (
                    <li key={s} className="flex items-start gap-2 text-xs text-slate-600">
                      <span className="mt-1 w-1.5 h-1.5 bg-emerald-400 rounded-full flex-shrink-0" />
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {deepDive.needs.length > 0 && (
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Heart className="w-4 h-4 text-rose-500" />
                  <span className="text-sm font-semibold text-slate-800">Needs</span>
                </div>
                <ul className="space-y-1.5">
                  {deepDive.needs.map((s) => (
                    <li key={s} className="flex items-start gap-2 text-xs text-slate-600">
                      <span className="mt-1 w-1.5 h-1.5 bg-rose-400 rounded-full flex-shrink-0" />
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {deepDive.likes.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <p className="text-sm font-semibold text-slate-800 mb-2">Likes</p>
                <ul className="space-y-1.5">
                  {deepDive.likes.map((s) => (
                    <li key={s} className="flex items-start gap-2 text-xs text-slate-600">
                      <span className="text-emerald-500">✓</span> {s}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-800 mb-2">Dislikes</p>
                <ul className="space-y-1.5">
                  {deepDive.dislikes.map((s) => (
                    <li key={s} className="flex items-start gap-2 text-xs text-slate-600">
                      <span className="text-rose-400">✗</span> {s}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {deepDive.warningSignals.length > 0 && (
            <div className="bg-amber-50 border border-amber-100 rounded-xl p-4">
              <div className="flex items-center gap-2 mb-2">
                <AlertTriangle className="w-4 h-4 text-amber-500" />
                <span className="text-sm font-semibold text-amber-800">Warning Signals</span>
              </div>
              <ul className="space-y-1.5">
                {deepDive.warningSignals.map((s) => (
                  <li key={s} className="flex items-start gap-2 text-xs text-amber-700">
                    <span className="mt-1 w-1.5 h-1.5 bg-amber-400 rounded-full flex-shrink-0" />
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </motion.div>
      )}
    </div>
  );
}

export function ReportPage() {
  const navigate = useNavigate();

  const overallRadarData = [
    { label: 'Control', value: 37 },
    { label: 'Affiliate', value: 76 },
    { label: 'Retreat', value: 63 },
    { label: 'Awareness', value: 57 },
  ];

  const colorModelBarData = reportData.colorModel.map((c) => ({
    name: c.label,
    value: c.label === 'Affiliate' ? 76 : c.label === 'Control' ? 37 : c.label === 'Retreat' ? 63 : 57,
    color: c.hex,
  }));

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Header actions */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-emerald-50 rounded-full border border-emerald-100 text-emerald-600 text-xs font-medium mb-2">
            <Star className="w-3.5 h-3.5" />
            Report Ready
          </div>
          <h1 className="text-slate-800 text-2xl">Your Behavioral Report</h1>
          <p className="text-slate-500 text-sm">Completed on {reportData.user.completedAt}</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-2 px-4 py-2.5 text-sm border border-slate-200 text-slate-600 rounded-xl hover:bg-slate-50 transition">
            <Share2 className="w-4 h-4" />
            Share
          </button>
          <button className="hidden sm:flex items-center gap-2 px-4 py-2.5 text-sm border border-slate-200 text-slate-600 rounded-xl hover:bg-slate-50 transition">
            <Printer className="w-4 h-4" />
            Print
          </button>
          <button className="flex items-center gap-2 px-4 py-2.5 text-sm bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition shadow-md">
            <Download className="w-4 h-4" />
            Download PDF
          </button>
        </div>
      </div>

      {/* 1. Intro section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-br from-indigo-700 to-indigo-900 rounded-2xl p-8 text-white relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-32 translate-x-32" />
        <div className="relative">
          <p className="text-indigo-200 text-sm mb-4">Welcome, {reportData.user.name}</p>
          <h2 className="text-3xl mb-4">Understanding Your Behavioral Assessment</h2>
          <p className="text-indigo-200 leading-relaxed max-w-2xl text-sm">
            This report reveals your natural behavioral tendencies — how you think, communicate, make decisions, and respond under pressure. It is not a measure of intelligence or capability. It is a mirror of your authentic self, designed to guide your growth, improve your relationships, and maximize your professional effectiveness.
          </p>
          <div className="mt-6 flex items-center gap-6">
            {[
              { icon: TrendingUp, label: 'Growth-Oriented' },
              { icon: Users, label: 'Relationship-Focused' },
              { icon: Target, label: 'Action-Ready' },
            ].map((item) => (
              <div key={item.label} className="flex items-center gap-2">
                <item.icon className="w-4 h-4 text-indigo-300" />
                <span className="text-indigo-200 text-xs">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* 2. Overall Behavioral Type */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-white rounded-2xl border border-slate-100 shadow-sm p-8"
      >
        <h2 className="text-slate-800 font-semibold text-lg mb-1">Your Overall Behavioral Type</h2>
        <p className="text-slate-500 text-sm mb-6">Based on all four assessment contexts combined</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-50 border border-emerald-200 rounded-xl mb-4">
              <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full" />
              <span className="text-emerald-700 font-semibold">HUMANITARIAN</span>
            </div>
            <p className="text-slate-600 text-sm leading-relaxed">
              {reportData.overallDescription}
            </p>
            <div className="mt-5 grid grid-cols-2 gap-3">
              {[
                { label: 'Control', value: 37, color: '#ef4444', bg: 'bg-red-50' },
                { label: 'Affiliate', value: 76, color: '#10b981', bg: 'bg-emerald-50' },
                { label: 'Retreat', value: 63, color: '#6b7280', bg: 'bg-slate-100' },
                { label: 'Awareness', value: 57, color: '#3b82f6', bg: 'bg-blue-50' },
              ].map((d) => (
                <div key={d.label} className={`${d.bg} rounded-xl p-3`}>
                  <p className="text-xs text-slate-500 mb-0.5">{d.label}</p>
                  <div className="flex items-center gap-2">
                    <span className="text-lg font-semibold" style={{ color: d.color }}>{d.value}</span>
                    <span className="text-xs text-slate-400">/ 100</span>
                  </div>
                  <div className="mt-1.5 h-1 bg-white rounded-full overflow-hidden">
                    <div className="h-full rounded-full" style={{ width: `${d.value}%`, backgroundColor: d.color }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="h-[220px]">
            <CustomRadar data={overallRadarData} color="#10b981" />
          </div>
        </div>
      </motion.div>

      {/* 3. Four Quadrants */}
      <div>
        <h2 className="text-slate-800 font-semibold text-lg mb-1">Four Behavioral Contexts</h2>
        <p className="text-slate-500 text-sm mb-5">Click each card to expand deep-dive insights</p>
        <div className="space-y-4">
          {reportData.quadrants.map((q) => (
            <QuadrantCard key={q.id} quadrant={q} />
          ))}
        </div>
      </div>

      {/* 5. Communication Insights */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6"
      >
        <div className="flex items-center gap-2 mb-5">
          <MessageSquare className="w-5 h-5 text-indigo-600" />
          <h2 className="text-slate-800 font-semibold text-lg">Communication Insights</h2>
        </div>
        <p className="text-slate-500 text-sm mb-5">How to interact effectively with each behavioral type</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {reportData.communicationInsights.map((ci) => (
            <div key={ci.type} className="border border-slate-200 rounded-xl p-4">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-xl">{ci.icon}</span>
                <p className="font-medium text-slate-800 text-sm">{ci.type}</p>
              </div>
              <ul className="space-y-2">
                {ci.howToInteract.map((tip) => (
                  <li key={tip} className="flex items-start gap-2 text-xs text-slate-600">
                    <span className="mt-1 w-1.5 h-1.5 bg-slate-300 rounded-full flex-shrink-0" />
                    {tip}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </motion.div>

      {/* 6. Stress Management */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6"
      >
        <div className="flex items-center gap-2 mb-5">
          <AlertTriangle className="w-5 h-5 text-amber-500" />
          <h2 className="text-slate-800 font-semibold text-lg">Stress Management</h2>
        </div>
        <p className="text-slate-500 text-sm mb-5">Personalized recommendations based on your behavioral profile</p>
        <div className="space-y-4">
          {reportData.stressManagement.map((item, i) => (
            <div key={item.title} className="border border-slate-200 rounded-xl p-5">
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-xl bg-amber-100 flex items-center justify-center text-sm font-bold text-amber-700 flex-shrink-0">
                  {i + 1}
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-slate-800 mb-1">{item.title}</p>
                  <p className="text-slate-500 text-sm mb-3 leading-relaxed">{item.description}</p>
                  <div className="space-y-1.5">
                    {item.steps.map((step) => (
                      <div key={step} className="flex items-center gap-2 text-xs text-slate-600">
                        <ArrowRight className="w-3 h-3 text-amber-500 flex-shrink-0" />
                        {step}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* 7. Behavior vs Personality */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-8 text-white"
      >
        <h2 className="text-xl mb-3">Behavior vs. Personality</h2>
        <p className="text-slate-300 text-sm leading-relaxed mb-6">
          BSP measures your <strong className="text-white">behavioral tendencies</strong> — how you naturally act and respond — not your fixed personality. Behaviors can be learned, adapted, and developed. Your personality is the unique blend of nature and nurture that makes you who you are.
        </p>
        <div className="grid grid-cols-2 gap-4">
          {[
            { title: 'Behavior', desc: 'Observable, flexible, context-dependent patterns of action', icon: '⚡', color: 'from-indigo-600 to-indigo-700' },
            { title: 'Personality', desc: 'Deep, stable traits shaped by genes and life experience', icon: '🌟', color: 'from-violet-600 to-violet-700' },
          ].map((item) => (
            <div key={item.title} className={`bg-gradient-to-br ${item.color} rounded-xl p-4`}>
              <span className="text-2xl">{item.icon}</span>
              <p className="font-semibold text-white mt-2 mb-1">{item.title}</p>
              <p className="text-white/70 text-xs leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </motion.div>

      {/* 8. Color Model */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6"
      >
        <h2 className="text-slate-800 font-semibold text-lg mb-1">The BSP Color Model</h2>
        <p className="text-slate-500 text-sm mb-6">Four behavioral dimensions that make up every person's unique profile</p>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
          {reportData.colorModel.map((c) => (
            <div key={c.color} className="rounded-xl p-4 border-2" style={{ borderColor: c.hex + '40', backgroundColor: c.hex + '10' }}>
              <div className="w-8 h-8 rounded-full mb-3" style={{ backgroundColor: c.hex }} />
              <p className="font-semibold text-slate-800 text-sm">{c.color}</p>
              <p className="text-slate-500 text-xs mb-2">{c.label}</p>
              <div className="space-y-1">
                {c.traits.map((t) => (
                  <p key={t} className="text-xs text-slate-500">{t}</p>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="flex items-end justify-between gap-4 h-[160px] px-4">
          {colorModelBarData.map((entry) => (
            <div key={entry.name} className="flex flex-col items-center flex-1 h-full justify-end">
              <span className="text-xs text-slate-600 font-medium mb-1">{entry.value}</span>
              <div
                className="w-full max-w-[40px] rounded-t-lg transition-all"
                style={{
                  height: `${(entry.value / 100) * 120}px`,
                  backgroundColor: entry.color,
                }}
              />
              <span className="text-xs text-slate-500 mt-2">{entry.name}</span>
            </div>
          ))}
        </div>
      </motion.div>

      {/* 9. Next Steps */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6"
      >
        <h2 className="text-slate-800 font-semibold text-lg mb-1">Your Next Steps</h2>
        <p className="text-slate-500 text-sm mb-5">Continue your growth journey with these personalized recommendations</p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {reportData.nextSteps.map((step, i) => (
            <div key={step.title} className="border border-slate-200 rounded-xl p-5 hover:border-indigo-200 hover:shadow-md transition-all cursor-pointer group">
              <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center mb-4 group-hover:bg-indigo-100 transition">
                {i === 0 ? <Users className="w-5 h-5 text-indigo-600" /> : i === 1 ? <Target className="w-5 h-5 text-indigo-600" /> : <Share2 className="w-5 h-5 text-indigo-600" />}
              </div>
              <p className="font-semibold text-slate-800 text-sm mb-2">{step.title}</p>
              <p className="text-slate-500 text-xs leading-relaxed mb-4">{step.description}</p>
              <button
                onClick={() => i === 0 ? navigate('/scheduling') : undefined}
                className="flex items-center gap-1.5 text-xs text-indigo-600 font-medium group-hover:gap-2.5 transition-all"
              >
                {step.cta} <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Bispy Bot */}
      {/* Auto-opens via Layout's useEffect on /results route */}
    </div>
  );
}