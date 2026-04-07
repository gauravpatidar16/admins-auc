import { useNavigate } from 'react-router';
import {
  Play, Clock, MessageSquare, TrendingUp, Users, Shield, ArrowRight,
  CheckCircle, SkipForward,
} from 'lucide-react';
import { motion } from 'motion/react';

const infoCards = [
  {
    icon: TrendingUp,
    color: 'text-indigo-600',
    bg: 'bg-indigo-50',
    title: 'What It Measures',
    items: [
      'Communication style & preferences',
      'Decision-making tendencies',
      'Team dynamics & collaboration',
      'Stress response patterns',
    ],
  },
  {
    icon: Users,
    color: 'text-emerald-600',
    bg: 'bg-emerald-50',
    title: 'Why It Matters',
    items: [
      'Improves all your relationships',
      'Boosts professional effectiveness',
      'Enhances emotional intelligence',
      'Unlocks personal growth pathways',
    ],
  },
  {
    icon: Shield,
    color: 'text-violet-600',
    bg: 'bg-violet-50',
    title: "What You'll Receive",
    items: [
      'Full behavioral profile report',
      'Personalized insights & strategies',
      'Communication style guide',
      'AI coaching from Bispy Bot',
    ],
  },
];

const howToAnswer = [
  {
    icon: '🎯',
    title: 'Answer naturally',
    desc: 'Base your answers on your natural tendencies — not how you wish you were.',
  },
  {
    icon: '✅',
    title: 'No right or wrong',
    desc: 'Every answer is valid. There are no better or worse behavioral types.',
  },
  {
    icon: '💾',
    title: 'Save & resume',
    desc: 'Your progress is automatically saved. Come back anytime to continue.',
  },
];

export function AssessmentIntroPage() {
  const navigate = useNavigate();

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-indigo-50 rounded-full border border-indigo-100 text-indigo-600 text-xs font-medium mb-4">
          <Clock className="w-3.5 h-3.5" />
          6–15 minutes · 12–60 questions
        </div>
        <h1 className="text-slate-800 text-3xl mb-3">BSP Behavioral Assessment</h1>
        <p className="text-slate-500 max-w-xl mx-auto">
          A scientifically grounded tool to help you understand how you naturally behave — at work, under stress, and in your personal life.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left: Video Player + How to Answer */}
        <div className="space-y-6">
          {/* Video Player */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-slate-900 rounded-2xl overflow-hidden shadow-xl relative aspect-video group cursor-pointer"
          >
            <img
              src="https://images.unsplash.com/photo-1764908912200-a516ab1a9b95?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBjb2FjaGluZyUyMGdyb3d0aCUyMGpvdXJuZXl8ZW58MXx8fHwxNzc1NDYwNzczfDA&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Introduction video"
              className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-50 transition"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform">
                <Play className="w-7 h-7 text-indigo-700 ml-1" />
              </div>
              <p className="text-white text-sm mt-3 font-medium">Watch Introduction (3:42)</p>
              <p className="text-white/60 text-xs mt-1">Dr. John Mlinarcik explains BSP</p>
            </div>
            <div className="absolute bottom-4 left-4 right-4">
              <div className="h-1 bg-white/20 rounded-full">
                <div className="w-0 h-full bg-indigo-400 rounded-full" />
              </div>
            </div>
          </motion.div>

          {/* How to Answer */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6"
          >
            <div className="flex items-center gap-2 mb-5">
              <MessageSquare className="w-5 h-5 text-indigo-600" />
              <h2 className="text-slate-800 font-semibold">How to Answer</h2>
            </div>
            <div className="space-y-4">
              {howToAnswer.map((item) => (
                <div key={item.title} className="flex items-start gap-4">
                  <span className="text-2xl flex-shrink-0">{item.icon}</span>
                  <div>
                    <p className="text-slate-800 text-sm font-medium">{item.title}</p>
                    <p className="text-slate-500 text-xs mt-0.5 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-5 bg-amber-50 border border-amber-100 rounded-xl px-4 py-3 flex items-start gap-3">
              <span className="text-lg flex-shrink-0">💡</span>
              <p className="text-amber-800 text-xs leading-relaxed">
                <span className="font-semibold">Tip:</span> Answer based on who you really are, not who you want to be. The more honest you are, the more accurate and useful your results will be.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Right: Info Cards */}
        <div className="space-y-4">
          {infoCards.map((card, i) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 + i * 0.1 }}
              className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className={`w-10 h-10 rounded-xl ${card.bg} flex items-center justify-center`}>
                  <card.icon className={`w-5 h-5 ${card.color}`} />
                </div>
                <h3 className="text-slate-800 font-semibold">{card.title}</h3>
              </div>
              <div className="space-y-2.5">
                {card.items.map((item) => (
                  <div key={item} className="flex items-center gap-2.5">
                    <CheckCircle className={`w-4 h-4 flex-shrink-0 ${card.color}`} />
                    <span className="text-slate-600 text-sm">{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}

          {/* Stats bar */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-gradient-to-r from-indigo-600 to-indigo-800 rounded-2xl p-5 text-white"
          >
            <div className="grid grid-cols-3 gap-4 text-center">
              {[
                { value: '5,000+', label: 'Assessments taken' },
                { value: '97%', label: 'Report accuracy' },
                { value: '4.9★', label: 'User rating' },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="text-xl font-semibold">{stat.value}</p>
                  <p className="text-indigo-200 text-xs mt-0.5">{stat.label}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* CTA */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
      >
        <button
          onClick={() => navigate('/assessment/instructions')}
          className="flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-indigo-600 to-indigo-700 text-white rounded-2xl font-medium shadow-lg hover:shadow-xl hover:from-indigo-700 hover:to-indigo-800 transition-all"
        >
          Continue to Instructions
          <ArrowRight className="w-5 h-5" />
        </button>
        <button
          onClick={() => navigate('/assessment/take')}
          className="flex items-center gap-2 px-6 py-4 text-slate-500 hover:text-slate-800 text-sm transition"
        >
          <SkipForward className="w-4 h-4" />
          Skip intro — Start Assessment
        </button>
      </motion.div>
    </div>
  );
}
