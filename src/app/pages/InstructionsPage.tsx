import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ArrowRight, ArrowLeft, Lightbulb, Info, AlertTriangle } from 'lucide-react';
import { motion } from 'motion/react';
import * as Slider from '@radix-ui/react-slider';

const scalePoints = [
  { value: 1, label: 'Least like me', desc: 'This behavior is very uncommon for me' },
  { value: 5, label: 'Sometimes', desc: 'This happens about half the time for me' },
  { value: 10, label: 'Most like me', desc: 'This is very typical of how I behave' },
];

const demoOptions = [
  { id: 'a', text: 'I take charge and lead others decisively' },
  { id: 'b', text: 'I listen carefully and build consensus' },
  { id: 'c', text: 'I work through problems analytically' },
  { id: 'd', text: 'I support others and maintain harmony' },
];

export function InstructionsPage() {
  const navigate = useNavigate();
  const [demoValues, setDemoValues] = useState<Record<string, number>>({ a: 7, b: 4, c: 6, d: 2 });

  const maxVal = Math.max(...Object.values(demoValues));
  const minVal = Math.min(...Object.values(demoValues));

  const getSliderColor = (optId: string, val: number) => {
    if (val === 10) return 'bg-indigo-600';
    if (val === 1) return 'bg-slate-300';
    return 'bg-slate-400';
  };

  const getHighlight = (val: number) => {
    if (val === maxVal && maxVal === 10) return 'border-indigo-300 bg-indigo-50';
    if (val === minVal && minVal === 1) return 'border-slate-200 bg-slate-50';
    return 'border-slate-200 bg-white';
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-indigo-50 rounded-full border border-indigo-100 text-indigo-600 text-xs font-medium mb-4">
          <Info className="w-3.5 h-3.5" />
          Step 2 of 2 — Instructions
        </div>
        <h1 className="text-slate-800 text-2xl mb-2">How to Complete the Assessment</h1>
        <p className="text-slate-500 text-sm max-w-xl">
          Read through these instructions carefully before starting. Understanding the scale will help you give more accurate and useful responses.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left: Instructions */}
        <div className="space-y-5">
          {/* How to Answer */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6"
          >
            <h2 className="text-slate-800 font-semibold mb-5">Understanding the Scale</h2>
            <div className="space-y-4">
              {scalePoints.map((point) => (
                <div key={point.value} className="flex items-start gap-4">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 text-sm font-bold ${
                    point.value === 1
                      ? 'bg-slate-100 text-slate-500'
                      : point.value === 10
                      ? 'bg-indigo-100 text-indigo-700'
                      : 'bg-amber-100 text-amber-700'
                  }`}>
                    {point.value}
                  </div>
                  <div>
                    <p className="text-slate-800 text-sm font-medium">{point.label}</p>
                    <p className="text-slate-500 text-xs mt-0.5">{point.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Scale visual */}
            <div className="mt-5 pt-5 border-t border-slate-100">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-slate-400">1</span>
                <span className="text-xs text-slate-400 font-medium">Scale</span>
                <span className="text-xs text-slate-400">10</span>
              </div>
              <div className="h-3 rounded-full bg-gradient-to-r from-slate-200 via-slate-300 to-indigo-500" />
              <div className="flex justify-between mt-1">
                <span className="text-xs text-slate-400">Least like me</span>
                <span className="text-xs text-indigo-500">Most like me</span>
              </div>
            </div>
          </motion.div>

          {/* Rules */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6"
          >
            <h2 className="text-slate-800 font-semibold mb-4">Critical Rules</h2>
            <div className="space-y-3">
              {[
                {
                  icon: '🥇',
                  rule: 'Assign ONE option a score of 10',
                  detail: 'The option that is MOST like you must get exactly 10',
                  highlight: 'bg-indigo-50 border-indigo-200',
                },
                {
                  icon: '🔻',
                  rule: 'Assign ONE option a score of 1',
                  detail: 'The option that is LEAST like you must get exactly 1',
                  highlight: 'bg-slate-50 border-slate-200',
                },
                {
                  icon: '🎚️',
                  rule: 'Remaining two: scores between 2–9',
                  detail: 'The other options should reflect your relative tendencies',
                  highlight: 'bg-amber-50 border-amber-200',
                },
              ].map((item) => (
                <div key={item.rule} className={`flex items-start gap-3 p-3 rounded-xl border ${item.highlight}`}>
                  <span className="text-xl flex-shrink-0">{item.icon}</span>
                  <div>
                    <p className="text-slate-800 text-sm font-medium">{item.rule}</p>
                    <p className="text-slate-500 text-xs mt-0.5">{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Important Notes */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6"
          >
            <div className="flex items-center gap-2 mb-4">
              <AlertTriangle className="w-4 h-4 text-amber-500" />
              <h2 className="text-slate-800 font-semibold">Important Notes</h2>
            </div>
            <ul className="space-y-2">
              {[
                'Answer as you ARE, not as you think you should be',
                'Think about your current role and situation',
                'Consider your typical patterns, not one-off events',
                'Your answers are completely private and confidential',
                'There are 4 sections of 15 questions each',
              ].map((note) => (
                <li key={note} className="flex items-start gap-2 text-sm text-slate-600">
                  <span className="mt-1.5 w-1.5 h-1.5 bg-slate-300 rounded-full flex-shrink-0" />
                  {note}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Right: Interactive Demo */}
        <div className="space-y-5">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6"
          >
            <div className="flex items-center gap-2 mb-2">
              <div className="w-6 h-6 rounded-full bg-indigo-100 flex items-center justify-center">
                <Lightbulb className="w-3.5 h-3.5 text-indigo-600" />
              </div>
              <span className="text-xs text-indigo-600 font-medium">Interactive Demo</span>
            </div>
            <h3 className="text-slate-800 font-semibold mb-1">Try it out below</h3>
            <p className="text-slate-500 text-xs mb-5">
              Practice using the sliders. Remember: one must be 10, one must be 1.
            </p>

            <div className="bg-slate-50 rounded-xl p-4 mb-5 border border-slate-200">
              <p className="text-slate-700 text-sm font-medium">
                When working in a team, I tend to...
              </p>
            </div>

            <div className="space-y-5">
              {demoOptions.map((opt) => {
                const val = demoValues[opt.id];
                const isMax = val === 10;
                const isMin = val === 1;
                return (
                  <div
                    key={opt.id}
                    className={`p-4 rounded-xl border-2 transition-all duration-200 ${getHighlight(val)}`}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <p className="text-slate-700 text-sm flex-1 pr-3">{opt.text}</p>
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold flex-shrink-0 transition-all ${
                        isMax ? 'bg-indigo-600 text-white' : isMin ? 'bg-slate-200 text-slate-500' : 'bg-slate-100 text-slate-600'
                      }`}>
                        {val}
                      </div>
                    </div>

                    <div className="space-y-2">
                      {/* Number scale chips */}
                      <div className="flex items-center gap-1.5">
                        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => {
                          const isSelected = val === num;
                          return (
                            <motion.button
                              key={num}
                              type="button"
                              onClick={() => setDemoValues((prev) => ({ ...prev, [opt.id]: num }))}
                              whileHover={{ scale: 1.12 }}
                              whileTap={{ scale: 0.92 }}
                              className={`relative w-8 h-8 rounded-lg text-xs font-semibold transition-all duration-150 flex-shrink-0 cursor-pointer ${
                                isSelected
                                  ? num === 10
                                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-200'
                                    : num === 1
                                    ? 'bg-slate-700 text-white shadow-md shadow-slate-200'
                                    : 'bg-indigo-100 text-indigo-700 ring-2 ring-indigo-300'
                                  : 'bg-slate-100 text-slate-500 hover:bg-slate-200 hover:text-slate-700'
                              }`}
                            >
                              {num}
                              {isSelected && num === 10 && (
                                <motion.span
                                  className="absolute inset-0 rounded-lg bg-current opacity-20"
                                  initial={{ scale: 1 }}
                                  animate={{ scale: [1, 1.4, 1], opacity: [0.2, 0, 0.2] }}
                                  transition={{ duration: 1.5, repeat: Infinity }}
                                />
                              )}
                            </motion.button>
                          );
                        })}
                      </div>
                      <div className="flex justify-between text-xs text-slate-400">
                        <span>1 = Least like me</span>
                        <span>10 = Most like me</span>
                      </div>
                    </div>

                    {isMax && (
                      <div className="mt-2 flex items-center gap-1.5 text-xs text-indigo-600">
                        <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full" />
                        Most like me
                      </div>
                    )}
                    {isMin && (
                      <div className="mt-2 flex items-center gap-1.5 text-xs text-slate-500">
                        <span className="w-1.5 h-1.5 bg-slate-300 rounded-full" />
                        Least like me
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Validation status */}
            <div className={`mt-5 p-3 rounded-xl flex items-center gap-3 text-sm transition-all ${
              maxVal === 10 && minVal === 1
                ? 'bg-emerald-50 border border-emerald-200 text-emerald-700'
                : 'bg-amber-50 border border-amber-200 text-amber-700'
            }`}>
              <span className="text-lg">{maxVal === 10 && minVal === 1 ? '✅' : '⚠️'}</span>
              <span>
                {maxVal === 10 && minVal === 1
                  ? 'Perfect! One option is 10 (most) and one is 1 (least).'
                  : `Remember: assign 10 to one option and 1 to another. Current: max=${maxVal}, min=${minVal}`}
              </span>
            </div>
          </motion.div>

          {/* Tip highlight */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-gradient-to-r from-indigo-600 to-indigo-800 rounded-2xl p-6 text-white"
          >
            <div className="flex items-start gap-3">
              <span className="text-2xl">💡</span>
              <div>
                <p className="font-semibold mb-2">Pro Tip</p>
                <p className="text-indigo-200 text-sm leading-relaxed">
                  Use the <strong className="text-white">full 1–10 range</strong> for more accurate results. Avoid clustering all your answers in the middle — the spread between your scores is what reveals your true behavioral profile.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Navigation */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="flex items-center justify-between pt-4"
      >
        <button
          onClick={() => navigate('/assessment')}
          className="flex items-center gap-2 px-5 py-3 text-slate-600 hover:text-slate-800 text-sm font-medium transition border border-slate-200 rounded-xl hover:bg-slate-50"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Intro
        </button>

        <button
          onClick={() => navigate('/assessment/take')}
          className="flex items-center gap-3 px-8 py-3.5 bg-gradient-to-r from-indigo-600 to-indigo-700 text-white rounded-2xl font-medium shadow-lg hover:shadow-xl hover:from-indigo-700 hover:to-indigo-800 transition-all"
        >
          Start Assessment
          <ArrowRight className="w-5 h-5" />
        </button>
      </motion.div>
    </div>
  );
}