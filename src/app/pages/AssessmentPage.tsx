import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router';
import {
  ArrowLeft, ArrowRight, CheckCircle, AlertTriangle, Save, Zap,
  FastForward, X, Sparkles, Info,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { assessmentSections } from '../data/assessmentData';

type OptionValues = Record<string, number>;
type QuestionAnswers = Record<string, OptionValues>;
type SectionAnswers = Record<string, QuestionAnswers>;

const sectionColors = {
  indigo: { ring: 'ring-indigo-200', bg: 'bg-indigo-50', text: 'text-indigo-600', fill: 'bg-indigo-500', stepBg: 'bg-indigo-600', gradFrom: 'from-indigo-600', gradTo: 'to-indigo-700', chipActive: 'bg-indigo-600 text-white shadow-md shadow-indigo-200', chip10: 'bg-indigo-600 text-white ring-2 ring-indigo-300 shadow-lg shadow-indigo-200', chip1: 'bg-slate-200 text-slate-600 ring-2 ring-slate-300', maxCard: 'border-indigo-300 bg-indigo-50/70 shadow-md shadow-indigo-100', minCard: 'border-slate-300 bg-slate-50' },
  rose: { ring: 'ring-rose-200', bg: 'bg-rose-50', text: 'text-rose-600', fill: 'bg-rose-500', stepBg: 'bg-rose-600', gradFrom: 'from-rose-600', gradTo: 'to-rose-700', chipActive: 'bg-rose-600 text-white shadow-md shadow-rose-200', chip10: 'bg-rose-600 text-white ring-2 ring-rose-300 shadow-lg shadow-rose-200', chip1: 'bg-slate-200 text-slate-600 ring-2 ring-slate-300', maxCard: 'border-rose-300 bg-rose-50/70 shadow-md shadow-rose-100', minCard: 'border-slate-300 bg-slate-50' },
  emerald: { ring: 'ring-emerald-200', bg: 'bg-emerald-50', text: 'text-emerald-600', fill: 'bg-emerald-500', stepBg: 'bg-emerald-600', gradFrom: 'from-emerald-600', gradTo: 'to-emerald-700', chipActive: 'bg-emerald-600 text-white shadow-md shadow-emerald-200', chip10: 'bg-emerald-600 text-white ring-2 ring-emerald-300 shadow-lg shadow-emerald-200', chip1: 'bg-slate-200 text-slate-600 ring-2 ring-slate-300', maxCard: 'border-emerald-300 bg-emerald-50/70 shadow-md shadow-emerald-100', minCard: 'border-slate-300 bg-slate-50' },
  amber: { ring: 'ring-amber-200', bg: 'bg-amber-50', text: 'text-amber-600', fill: 'bg-amber-500', stepBg: 'bg-amber-500', gradFrom: 'from-amber-500', gradTo: 'to-amber-600', chipActive: 'bg-amber-500 text-white shadow-md shadow-amber-200', chip10: 'bg-amber-500 text-white ring-2 ring-amber-300 shadow-lg shadow-amber-200', chip1: 'bg-slate-200 text-slate-600 ring-2 ring-slate-300', maxCard: 'border-amber-300 bg-amber-50/70 shadow-md shadow-amber-100', minCard: 'border-slate-300 bg-slate-50' },
};

function generateValidAnswer(optionIds: string[]): OptionValues {
  const shuffled = [...optionIds].sort(() => Math.random() - 0.5);
  const result: OptionValues = {};
  result[shuffled[0]] = 10;
  result[shuffled[1]] = 1;
  // Remaining two get random 2-9
  const remaining = [shuffled[2], shuffled[3]];
  const v1 = 2 + Math.floor(Math.random() * 8); // 2-9
  let v2 = 2 + Math.floor(Math.random() * 8);
  while (v2 === v1) v2 = 2 + Math.floor(Math.random() * 8);
  result[remaining[0]] = v1;
  result[remaining[1]] = v2;
  return result;
}

export function AssessmentPage() {
  const navigate = useNavigate();
  const [sectionIdx, setSectionIdx] = useState(0);
  const [questionIdx, setQuestionIdx] = useState(0);
  const [answers, setAnswers] = useState<SectionAnswers>({});
  const [showValidationError, setShowValidationError] = useState(false);
  const [saved, setSaved] = useState(false);
  const [direction, setDirection] = useState(1);
  const [showQuickFillModal, setShowQuickFillModal] = useState(false);
  const [quickFillDone, setQuickFillDone] = useState(false);

  const section = assessmentSections[sectionIdx];
  const question = section.questions[questionIdx];
  const colors = sectionColors[section.color as keyof typeof sectionColors];

  const getOptionValues = useCallback(
    (sId: string, qId: string): OptionValues => {
      return answers[sId]?.[qId] || {};
    },
    [answers]
  );

  const currentVals = getOptionValues(section.id, question.id);
  const has10 = Object.values(currentVals).includes(10);
  const has1 = Object.values(currentVals).includes(1);
  const isValid = has10 && has1;
  const allOptionsHaveValues = question.options.every(o => currentVals[o.id] !== undefined);

  const setOptionValue = (optId: string, val: number) => {
    setShowValidationError(false);
    setAnswers((prev) => {
      const prevQ = prev[section.id]?.[question.id] || {};

      // Enforce: only one option can have 10, only one can have 1
      const newQ: OptionValues = { ...prevQ };

      if (val === 10) {
        // Remove any existing 10
        for (const key of Object.keys(newQ)) {
          if (newQ[key] === 10) delete newQ[key];
        }
      }
      if (val === 1) {
        // Remove any existing 1
        for (const key of Object.keys(newQ)) {
          if (newQ[key] === 1) delete newQ[key];
        }
      }

      newQ[optId] = val;

      // Auto-distribute: if we now have both 10 and 1, suggest values for unset options
      const vals10 = Object.entries(newQ).find(([, v]) => v === 10);
      const vals1 = Object.entries(newQ).find(([, v]) => v === 1);
      if (vals10 && vals1) {
        const unset = question.options
          .map(o => o.id)
          .filter(id => id !== vals10[0] && id !== vals1[0] && (newQ[id] === undefined || newQ[id] === 10 || newQ[id] === 1));
        if (unset.length > 0) {
          const usedMids = question.options
            .map(o => o.id)
            .filter(id => id !== vals10[0] && id !== vals1[0] && newQ[id] !== undefined && newQ[id] !== 10 && newQ[id] !== 1)
            .map(id => newQ[id]);
          const available = [2, 3, 4, 5, 6, 7, 8, 9].filter(v => !usedMids.includes(v));
          for (const id of unset) {
            if (available.length > 0) {
              const pick = available.splice(Math.floor(Math.random() * available.length), 1)[0];
              newQ[id] = pick;
            }
          }
        }
      }

      return {
        ...prev,
        [section.id]: {
          ...prev[section.id],
          [question.id]: newQ,
        },
      };
    });
  };

  // Quick complete handler
  const handleQuickComplete = () => {
    const newAnswers: SectionAnswers = {};
    for (const sec of assessmentSections) {
      newAnswers[sec.id] = {};
      for (const q of sec.questions) {
        const optIds = q.options.map(o => o.id);
        newAnswers[sec.id][q.id] = generateValidAnswer(optIds);
      }
    }
    setAnswers(newAnswers);
    setQuickFillDone(true);
    setShowQuickFillModal(false);
    // Go to last question of last section
    setSectionIdx(assessmentSections.length - 1);
    const lastSection = assessmentSections[assessmentSections.length - 1];
    setQuestionIdx(lastSection.questions.length - 1);
  };

  // Autosave feedback
  useEffect(() => {
    const timer = setInterval(() => {
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    }, 30000);
    return () => clearInterval(timer);
  }, []);

  const totalQuestions = assessmentSections.reduce((sum, s) => sum + s.questions.length, 0);
  const answeredCount = assessmentSections.reduce((sum, s) => {
    return sum + s.questions.filter((q) => {
      const opts = getOptionValues(s.id, q.id);
      return Object.values(opts).includes(10) && Object.values(opts).includes(1);
    }).length;
  }, 0);

  const handleNext = () => {
    if (!isValid) { setShowValidationError(true); return; }
    setShowValidationError(false);
    if (questionIdx < section.questions.length - 1) {
      setDirection(1);
      setQuestionIdx((q) => q + 1);
    } else if (sectionIdx < assessmentSections.length - 1) {
      setDirection(1);
      setSectionIdx((s) => s + 1);
      setQuestionIdx(0);
    } else {
      navigate('/assessment/submit');
    }
  };

  const handlePrev = () => {
    setShowValidationError(false);
    if (questionIdx > 0) {
      setDirection(-1);
      setQuestionIdx((q) => q - 1);
    } else if (sectionIdx > 0) {
      setDirection(-1);
      setSectionIdx((s) => s - 1);
      setQuestionIdx(assessmentSections[sectionIdx - 1].questions.length - 1);
    }
  };

  const isFirst = sectionIdx === 0 && questionIdx === 0;
  const isLast = sectionIdx === assessmentSections.length - 1 && questionIdx === section.questions.length - 1;

  const getCardStyle = (optId: string) => {
    const val = currentVals[optId];
    if (val === 10) return colors.maxCard;
    if (val === 1) return colors.minCard;
    if (val !== undefined) return 'border-slate-200 bg-white';
    return 'border-slate-200 bg-white';
  };

  const getChipStyle = (optVal: number | undefined, chipNum: number) => {
    if (optVal === undefined || optVal !== chipNum) {
      // Not selected
      return 'bg-slate-100 text-slate-500 hover:bg-slate-200 hover:text-slate-700';
    }
    // Selected
    if (chipNum === 10) return colors.chip10;
    if (chipNum === 1) return colors.chip1;
    return colors.chipActive;
  };

  return (
    <div className="max-w-3xl mx-auto">
      {/* Quick Complete Modal */}
      <AnimatePresence>
        {showQuickFillModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4"
            onClick={() => setShowQuickFillModal(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="bg-white rounded-2xl shadow-2xl p-6 max-w-sm w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center">
                  <FastForward className="w-5 h-5 text-amber-600" />
                </div>
                <div>
                  <h3 className="text-slate-800">Auto-fill assessment?</h3>
                  <p className="text-slate-400 text-xs">For testing purposes only</p>
                </div>
              </div>
              <p className="text-slate-600 text-sm mb-6 leading-relaxed">
                This will automatically complete all {totalQuestions} questions across 4 sections with valid randomized answers. Each question will have exactly one "Most like me" (10) and one "Least like me" (1).
              </p>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setShowQuickFillModal(false)}
                  className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 text-slate-600 text-sm hover:bg-slate-50 transition"
                >
                  Cancel
                </button>
                <button
                  onClick={handleQuickComplete}
                  className="flex-1 px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 text-white text-sm hover:shadow-lg transition-all flex items-center justify-center gap-2"
                >
                  <Zap className="w-4 h-4" />
                  Auto-fill All
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header with Quick Complete */}
      <div className="flex items-center justify-between mb-6">
        <div />
        <button
          onClick={() => setShowQuickFillModal(true)}
          className="flex items-center gap-2 px-3 py-2 rounded-xl border border-dashed border-amber-300 bg-amber-50 text-amber-700 text-xs hover:bg-amber-100 hover:border-amber-400 transition"
        >
          <FastForward className="w-3.5 h-3.5" />
          Quick Complete
        </button>
      </div>

      {/* Quick fill success banner */}
      <AnimatePresence>
        {quickFillDone && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="mb-4 flex items-center gap-3 bg-emerald-50 border border-emerald-200 rounded-xl px-4 py-3"
          >
            <CheckCircle className="w-4 h-4 text-emerald-500 flex-shrink-0" />
            <p className="text-emerald-700 text-sm flex-1">
              All {totalQuestions} questions auto-filled. Review answers or submit.
            </p>
            <button onClick={() => setQuickFillDone(false)} className="text-emerald-400 hover:text-emerald-600">
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Stepper */}
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-4 overflow-x-auto pb-2">
          {assessmentSections.map((s, i) => {
            const sc = sectionColors[s.color as keyof typeof sectionColors];
            const sectionDone = s.questions.every((q) => {
              const opts = getOptionValues(s.id, q.id);
              return Object.values(opts).includes(10) && Object.values(opts).includes(1);
            });
            const isCurrent = i === sectionIdx;
            return (
              <button
                key={s.id}
                onClick={() => { setSectionIdx(i); setQuestionIdx(0); setShowValidationError(false); }}
                className="flex items-center gap-2 flex-shrink-0"
              >
                <div className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium transition-all ${
                  isCurrent
                    ? `${sc.bg} ${sc.text} ring-2 ${sc.ring}`
                    : sectionDone
                    ? 'bg-emerald-50 text-emerald-600'
                    : 'bg-slate-100 text-slate-400'
                }`}>
                  {sectionDone ? (
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-500" />
                  ) : (
                    <span className={`w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold ${
                      isCurrent ? sc.stepBg + ' text-white' : 'bg-slate-300 text-white'
                    }`}>
                      {i + 1}
                    </span>
                  )}
                  <span className="hidden sm:block">{s.title}</span>
                  <span className="sm:hidden">{s.key}</span>
                </div>
                {i < assessmentSections.length - 1 && (
                  <div className={`w-6 h-px flex-shrink-0 ${sectionDone ? 'bg-emerald-300' : 'bg-slate-200'}`} />
                )}
              </button>
            );
          })}
        </div>

        {/* Global progress */}
        <div className="flex items-center gap-3 text-xs text-slate-500">
          <div className="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-indigo-500 to-emerald-500 rounded-full"
              animate={{ width: `${Math.round((answeredCount / totalQuestions) * 100)}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
          <span className="whitespace-nowrap font-medium">{answeredCount} / {totalQuestions} completed</span>
        </div>
      </div>

      {/* Section info bar */}
      <div className={`flex items-center gap-3 mb-6 px-4 py-3 rounded-2xl ${colors.bg}`}>
        <div className={`w-8 h-8 rounded-xl ${colors.stepBg} flex items-center justify-center text-white text-xs font-bold flex-shrink-0`}>
          {section.key}
        </div>
        <div>
          <p className={`text-sm font-semibold ${colors.text}`}>{section.title}</p>
          <p className="text-slate-500 text-xs">{section.subtitle}</p>
        </div>
        <div className="ml-auto flex items-center gap-2">
          <span className="text-xs text-slate-400 font-medium">
            Q {questionIdx + 1} / {section.questions.length}
          </span>
          {saved && (
            <span className="flex items-center gap-1 text-xs text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full">
              <Save className="w-3 h-3" /> Saved
            </span>
          )}
        </div>
      </div>

      {/* Section progress bar */}
      <div className="mb-6 h-1.5 bg-slate-100 rounded-full overflow-hidden">
        <motion.div
          className={`h-full ${colors.fill} rounded-full`}
          animate={{ width: `${((questionIdx + 1) / section.questions.length) * 100}%` }}
          transition={{ duration: 0.4 }}
        />
      </div>

      {/* Question + Options */}
      <AnimatePresence mode="wait">
        <motion.div
          key={`${sectionIdx}-${questionIdx}`}
          initial={{ opacity: 0, x: direction * 40 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -direction * 40 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
        >
          {/* Question prompt */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 mb-5">
            <div className="flex items-start gap-3">
              <div className={`w-8 h-8 rounded-xl ${colors.bg} flex items-center justify-center flex-shrink-0`}>
                <Zap className={`w-4 h-4 ${colors.text}`} />
              </div>
              <div>
                <p className="text-xs text-slate-400 mb-1 font-medium uppercase tracking-wide">Question Prompt</p>
                <p className="text-slate-800 leading-relaxed">{question.text}</p>
              </div>
            </div>
          </div>

          {/* Validation error */}
          <AnimatePresence>
            {showValidationError && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="mb-4 flex items-center gap-3 bg-amber-50 border border-amber-200 rounded-xl px-4 py-3"
              >
                <AlertTriangle className="w-4 h-4 text-amber-500 flex-shrink-0" />
                <p className="text-amber-700 text-sm">
                  Select one <strong>Most like me (10)</strong> and one <strong>Least like me (1)</strong> to continue.
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Instruction hint */}
          <div className="flex items-center gap-2 mb-4 px-1">
            <Info className="w-3.5 h-3.5 text-slate-400" />
            <p className="text-xs text-slate-400">
              Tap <span className="font-semibold text-indigo-500">10</span> for "Most like me" and <span className="font-semibold text-slate-600">1</span> for "Least like me" on any option. Remaining values auto-fill.
            </p>
          </div>

          {/* Options with number scale */}
          <div className="space-y-3 mb-6">
            {question.options.map((opt, i) => {
              const val = currentVals[opt.id];
              const optLabel = ['A', 'B', 'C', 'D'][i];
              const isMax = val === 10;
              const isMin = val === 1;

              return (
                <motion.div
                  key={opt.id}
                  layout
                  className={`rounded-2xl border-2 p-5 transition-all duration-200 ${getCardStyle(opt.id)}`}
                >
                  {/* Option header */}
                  <div className="flex items-start gap-3 mb-4">
                    <div className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold flex-shrink-0 transition-all ${
                      isMax ? colors.stepBg + ' text-white' : isMin ? 'bg-slate-200 text-slate-500' : 'bg-slate-100 text-slate-500'
                    }`}>
                      {optLabel}
                    </div>
                    <p className="text-slate-700 text-sm flex-1 leading-relaxed">{opt.text}</p>
                    {/* Selected value badge */}
                    <AnimatePresence mode="wait">
                      {val !== undefined && (
                        <motion.div
                          key={val}
                          initial={{ opacity: 0, scale: 0.7 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.7 }}
                          transition={{ type: 'spring', damping: 15, stiffness: 300 }}
                          className={`w-10 h-10 rounded-xl flex items-center justify-center text-sm font-bold flex-shrink-0 transition-all ${
                            val === 10
                              ? colors.stepBg + ' text-white shadow-md'
                              : val === 1
                              ? 'bg-slate-200 text-slate-500'
                              : 'bg-slate-100 text-slate-600'
                          }`}
                        >
                          {val}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Number scale chips */}
                  <div className="flex items-center gap-1.5 pl-10">
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => {
                      const isSelected = val === num;
                      // Disable 10 if another option already has 10
                      const otherHas10 = num === 10 && !isMax && has10;
                      const otherHas1 = num === 1 && !isMin && has1;
                      const disabled = otherHas10 || otherHas1;

                      return (
                        <motion.button
                          key={num}
                          type="button"
                          disabled={disabled}
                          onClick={() => setOptionValue(opt.id, num)}
                          whileHover={!disabled ? { scale: 1.12 } : {}}
                          whileTap={!disabled ? { scale: 0.92 } : {}}
                          className={`relative w-8 h-8 rounded-lg text-xs font-semibold transition-all duration-150 flex-shrink-0 ${
                            isSelected
                              ? getChipStyle(val, num)
                              : disabled
                              ? 'bg-slate-50 text-slate-300 cursor-not-allowed'
                              : 'bg-slate-100 text-slate-500 hover:bg-slate-200 hover:text-slate-700 cursor-pointer'
                          }`}
                        >
                          {num}
                          {/* Pulse effect on 10 */}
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

                  {/* Tag labels */}
                  <div className="pl-10 mt-2 h-5">
                    <AnimatePresence mode="wait">
                      {isMax && (
                        <motion.div
                          key="max"
                          initial={{ opacity: 0, y: -4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0 }}
                          className={`inline-flex items-center gap-1.5 text-xs ${colors.text} px-2.5 py-0.5 rounded-full ${colors.bg}`}
                        >
                          <Sparkles className="w-3 h-3" />
                          Most like me
                        </motion.div>
                      )}
                      {isMin && (
                        <motion.div
                          key="min"
                          initial={{ opacity: 0, y: -4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0 }}
                          className="inline-flex items-center gap-1.5 text-xs text-slate-500 bg-slate-100 px-2.5 py-0.5 rounded-full"
                        >
                          <span className="w-1.5 h-1.5 bg-slate-400 rounded-full" />
                          Least like me
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Validation status */}
          <div className={`flex items-center gap-3 p-3.5 rounded-xl mb-6 text-sm transition-all ${
            isValid && allOptionsHaveValues
              ? 'bg-emerald-50 border border-emerald-200 text-emerald-700'
              : 'bg-slate-50 border border-slate-200 text-slate-500'
          }`}>
            {isValid && allOptionsHaveValues ? (
              <>
                <CheckCircle className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                <span>This question is complete — you've assigned 10 (most) and 1 (least).</span>
              </>
            ) : (
              <>
                <AlertTriangle className="w-4 h-4 text-slate-400 flex-shrink-0" />
                <span>
                  {!has10 && !has1
                    ? <>Select <strong>10</strong> for your most-like-me option and <strong>1</strong> for your least-like-me option.</>
                    : !has10
                    ? <>Now select <strong>10</strong> for your most-like-me option.</>
                    : <>Now select <strong>1</strong> for your least-like-me option.</>
                  }
                </span>
              </>
            )}
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Sticky footer navigation */}
      <div className="sticky bottom-0 bg-white/90 backdrop-blur-sm border-t border-slate-100 -mx-6 px-6 py-4 flex items-center justify-between">
        <button
          onClick={handlePrev}
          disabled={isFirst}
          className="flex items-center gap-2 px-5 py-2.5 text-slate-600 hover:text-slate-800 text-sm font-medium border border-slate-200 rounded-xl hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition"
        >
          <ArrowLeft className="w-4 h-4" />
          Previous
        </button>

        <div className="flex items-center gap-3">
          <button
            onClick={() => { setSaved(true); setTimeout(() => setSaved(false), 2000); }}
            className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-slate-600 transition"
          >
            <Save className="w-3.5 h-3.5" />
            Save
          </button>

          <button
            onClick={handleNext}
            className={`flex items-center gap-2 px-6 py-2.5 rounded-xl font-medium text-sm shadow-md transition-all ${
              isValid
                ? `bg-gradient-to-r ${colors.gradFrom} ${colors.gradTo} text-white hover:shadow-lg`
                : 'bg-slate-200 text-slate-400 hover:bg-slate-300'
            }`}
          >
            {isLast ? 'Finish Assessment' : 'Next Question'}
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
