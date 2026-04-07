import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import { CheckCircle, Loader2, BarChart3, Brain, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const loadingSteps = [
  { icon: Brain, text: 'Analyzing your behavioral patterns…', duration: 2000 },
  { icon: BarChart3, text: 'Calculating your behavioral profile scores…', duration: 2000 },
  { icon: Sparkles, text: 'Generating personalized insights…', duration: 1800 },
  { icon: CheckCircle, text: 'Preparing your full report…', duration: 1500 },
];

export function SubmissionPage() {
  const navigate = useNavigate();
  const [phase, setPhase] = useState<'summary' | 'loading' | 'done'>('summary');
  const [loadingStep, setLoadingStep] = useState(0);
  const [progress, setProgress] = useState(0);

  const handleSubmit = async () => {
    setPhase('loading');
    let total = 0;
    const totalDuration = loadingSteps.reduce((s, step) => s + step.duration, 0);

    for (let i = 0; i < loadingSteps.length; i++) {
      setLoadingStep(i);
      const stepDuration = loadingSteps[i].duration;
      const startTime = Date.now();

      await new Promise<void>((resolve) => {
        const interval = setInterval(() => {
          const elapsed = Date.now() - startTime;
          const stepProgress = Math.min(elapsed / stepDuration, 1);
          const overallProgress = Math.round(((total + stepProgress * stepDuration) / totalDuration) * 100);
          setProgress(overallProgress);
          if (elapsed >= stepDuration) {
            clearInterval(interval);
            resolve();
          }
        }, 50);
      });

      total += stepDuration;
    }

    setProgress(100);
    setPhase('done');

    await new Promise((r) => setTimeout(r, 1200));
    navigate('/results');
  };

  return (
    <div className="max-w-2xl mx-auto py-8">
      <AnimatePresence mode="wait">
        {phase === 'summary' && (
          <motion.div
            key="summary"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-6"
          >
            <div className="text-center">
              <div className="w-16 h-16 rounded-2xl bg-emerald-100 flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-8 h-8 text-emerald-600" />
              </div>
              <h1 className="text-slate-800 text-2xl mb-2">Assessment Complete!</h1>
              <p className="text-slate-500 text-sm max-w-md mx-auto">
                You've answered all 60 questions across 4 behavioral contexts. Review your summary below, then submit to generate your personalized report.
              </p>
            </div>

            {/* Completion overview */}
            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
              <h2 className="text-slate-800 font-semibold mb-4">Completion Overview</h2>
              <div className="space-y-4">
                {[
                  { label: 'Professional Typical', questions: 15, color: 'bg-indigo-500', textColor: 'text-indigo-600', bg: 'bg-indigo-50' },
                  { label: 'Professional Stressful', questions: 15, color: 'bg-rose-500', textColor: 'text-rose-600', bg: 'bg-rose-50' },
                  { label: 'Personal Typical', questions: 15, color: 'bg-emerald-500', textColor: 'text-emerald-600', bg: 'bg-emerald-50' },
                  { label: 'Personal Stressful', questions: 15, color: 'bg-amber-500', textColor: 'text-amber-600', bg: 'bg-amber-50' },
                ].map((section) => (
                  <div key={section.label} className="flex items-center gap-4">
                    <div className={`flex-1 flex items-center gap-3 px-4 py-3 rounded-xl ${section.bg}`}>
                      <CheckCircle className={`w-4 h-4 ${section.textColor} flex-shrink-0`} />
                      <span className={`text-sm font-medium ${section.textColor}`}>{section.label}</span>
                      <span className="ml-auto text-xs text-slate-500">{section.questions} questions</span>
                    </div>
                    <div className={`w-6 h-6 rounded-full ${section.color} flex items-center justify-center flex-shrink-0`}>
                      <CheckCircle className="w-3.5 h-3.5 text-white" />
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-5 pt-5 border-t border-slate-100 grid grid-cols-3 gap-4 text-center">
                {[
                  { value: '60', label: 'Total Questions' },
                  { value: '4', label: 'Sections' },
                  { value: '100%', label: 'Complete' },
                ].map((stat) => (
                  <div key={stat.label}>
                    <p className="text-xl font-semibold text-slate-800">{stat.value}</p>
                    <p className="text-xs text-slate-500">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* What happens next */}
            <div className="bg-indigo-50 border border-indigo-100 rounded-2xl p-5">
              <h3 className="text-indigo-800 font-semibold text-sm mb-3">What happens next?</h3>
              <div className="space-y-2">
                {[
                  'Your answers will be scored and analyzed',
                  'Your behavioral profile will be generated',
                  'You\'ll receive a personalized report with insights',
                  'Bispy Bot will help you understand your results',
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-2 text-sm text-indigo-700">
                    <span className="w-5 h-5 rounded-full bg-indigo-600 text-white text-xs flex items-center justify-center flex-shrink-0">
                      {i + 1}
                    </span>
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => navigate('/assessment/take')}
                className="flex-1 px-6 py-3 border border-slate-200 text-slate-600 rounded-xl text-sm font-medium hover:bg-slate-50 transition"
              >
                Review Answers
              </button>
              <button
                onClick={handleSubmit}
                className="flex-2 px-8 py-3.5 bg-gradient-to-r from-indigo-600 to-indigo-700 text-white rounded-xl font-medium shadow-lg hover:shadow-xl hover:from-indigo-700 hover:to-indigo-800 transition-all text-sm flex items-center justify-center gap-2"
              >
                <Sparkles className="w-4 h-4" />
                Submit Assessment
              </button>
            </div>
          </motion.div>
        )}

        {phase === 'loading' && (
          <motion.div
            key="loading"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="text-center py-12 space-y-8"
          >
            {/* Animated icon */}
            <div className="relative w-24 h-24 mx-auto">
              <div className="absolute inset-0 rounded-full border-4 border-indigo-100" />
              <div
                className="absolute inset-0 rounded-full border-4 border-indigo-600 border-t-transparent transition-all duration-300"
                style={{
                  transform: `rotate(${(progress / 100) * 360}deg)`,
                  transition: 'transform 0.2s linear',
                }}
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <AnimatePresence mode="wait">
                  {loadingSteps[loadingStep] && (() => {
                    const Icon = loadingSteps[loadingStep].icon;
                    return (
                      <motion.div
                        key={loadingStep}
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.5 }}
                      >
                        <Icon className="w-10 h-10 text-indigo-600" />
                      </motion.div>
                    );
                  })()}
                </AnimatePresence>
              </div>
            </div>

            <div>
              <AnimatePresence mode="wait">
                <motion.p
                  key={loadingStep}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="text-slate-800 text-lg font-medium mb-2"
                >
                  {loadingSteps[loadingStep]?.text}
                </motion.p>
              </AnimatePresence>
              <p className="text-slate-400 text-sm">Please wait while we process your results…</p>
            </div>

            {/* Progress bar */}
            <div className="w-full max-w-sm mx-auto">
              <div className="flex justify-between text-xs text-slate-400 mb-2">
                <span>Processing</span>
                <span>{progress}%</span>
              </div>
              <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-indigo-500 to-emerald-500 rounded-full transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            {/* Steps */}
            <div className="flex justify-center gap-8">
              {loadingSteps.map((step, i) => {
                const Icon = step.icon;
                return (
                  <div key={i} className="flex flex-col items-center gap-1.5">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${
                      i < loadingStep
                        ? 'bg-emerald-100'
                        : i === loadingStep
                        ? 'bg-indigo-100'
                        : 'bg-slate-100'
                    }`}>
                      {i < loadingStep ? (
                        <CheckCircle className="w-4 h-4 text-emerald-600" />
                      ) : (
                        <Icon className={`w-4 h-4 ${i === loadingStep ? 'text-indigo-600' : 'text-slate-300'}`} />
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}

        {phase === 'done' && (
          <motion.div
            key="done"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-16 space-y-4"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 200 }}
              className="w-20 h-20 rounded-full bg-emerald-100 flex items-center justify-center mx-auto"
            >
              <CheckCircle className="w-10 h-10 text-emerald-600" />
            </motion.div>
            <h2 className="text-slate-800 text-xl font-semibold">Report Ready!</h2>
            <p className="text-slate-500 text-sm">Redirecting to your results…</p>
            <Loader2 className="w-5 h-5 text-indigo-600 animate-spin mx-auto" />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
