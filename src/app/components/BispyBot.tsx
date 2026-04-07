import { useState, useRef, useEffect } from 'react';
import { Bot, X, Send, Minimize2, Maximize2, ChevronDown } from 'lucide-react';

interface Message {
  id: number;
  role: 'bot' | 'user';
  text: string;
  time: string;
}

const getTime = () =>
  new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

const botResponses = [
  "That's a great question! Based on your Humanitarian profile, you naturally excel at building meaningful relationships. I'd suggest focusing on asserting your boundaries more — it will help you preserve your energy for what matters most.",
  "Your report shows you have exceptional affiliate tendencies. This means you thrive in collaborative environments. Have you considered joining our next team dynamics workshop?",
  "I noticed your stress profile shifts toward Retreat under pressure. This is common for Humanitarians. Would you like some personalized strategies to manage this more effectively?",
  "Based on your results, working with Dr. Mlinarcik on a 1:1 coaching session could really accelerate your growth. Shall I help you schedule a session?",
  "Your communication insights suggest you connect best with people who appreciate emotional depth. Try leading with warmth in your next challenging conversation — it will open more doors.",
  "Would you like to explore how to communicate more effectively with Control (Red) behavioral types? They respond well to directness and results-focused language.",
  "Remember — your behavioral style is your natural tendency, not a limitation. With awareness, you can flex your style to connect with anyone effectively.",
];

let responseIdx = 0;

const initialMessages: Message[] = [
  {
    id: 1,
    role: 'bot',
    text: "Hi, I'm Bispy Bot! 👋 I'm your personal AI behavioral coach, powered by Dr. John Mlinarcik's methodology. Let's work on your growth together.",
    time: getTime(),
  },
  {
    id: 2,
    role: 'bot',
    text: 'Would you like to explore your report insights, improve your communication style, or schedule a coaching session?',
    time: getTime(),
  },
];

const quickReplies = [
  'Explain my report',
  'Improve communication',
  'Book coaching session',
  'Manage stress better',
];

interface BispyBotProps {
  open: boolean;
  onToggle: () => void;
  autoOpen?: boolean;
}

export function BispyBot({ open, onToggle, autoOpen }: BispyBotProps) {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [minimized, setMinimized] = useState(false);
  const [hasAutoOpened, setHasAutoOpened] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (autoOpen && !hasAutoOpened) {
      const timer = setTimeout(() => {
        onToggle();
        setHasAutoOpened(true);
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [autoOpen, hasAutoOpened, onToggle]);

  useEffect(() => {
    if (open && !minimized) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, open, minimized]);

  const sendMessage = (text?: string) => {
    const msgText = text || input.trim();
    if (!msgText) return;

    const userMsg: Message = {
      id: messages.length + 1,
      role: 'user',
      text: msgText,
      time: getTime(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      const botMsg: Message = {
        id: messages.length + 2,
        role: 'bot',
        text: botResponses[responseIdx % botResponses.length],
        time: getTime(),
      };
      responseIdx++;
      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, 1200 + Math.random() * 800);
  };

  return (
    <>
      {/* Floating button when closed */}
      {!open && (
        <button
          onClick={onToggle}
          className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-gradient-to-br from-indigo-600 to-indigo-800 text-white shadow-xl flex items-center justify-center hover:scale-105 active:scale-95 transition-transform"
          aria-label="Open Bispy Bot"
        >
          <Bot className="w-6 h-6" />
          <span className="absolute top-0 right-0 w-3.5 h-3.5 bg-emerald-400 border-2 border-white rounded-full" />
        </button>
      )}

      {/* Chat panel */}
      {open && (
        <div
          className={`fixed bottom-6 right-6 z-50 w-96 bg-white rounded-3xl shadow-2xl border border-slate-100 flex flex-col overflow-hidden transition-all duration-300 ${
            minimized ? 'h-16' : 'h-[520px]'
          }`}
        >
          {/* Header */}
          <div className="flex items-center gap-3 px-5 py-4 bg-gradient-to-r from-indigo-700 to-indigo-800 flex-shrink-0">
            <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center">
              <Bot className="w-5 h-5 text-white" />
            </div>
            <div className="flex-1">
              <p className="text-white font-semibold text-sm">Bispy Bot</p>
              <p className="text-indigo-200 text-xs">Dr. John Mlinarcik · AI Coach</p>
            </div>
            <div className="flex items-center gap-1">
              <button
                onClick={() => setMinimized(!minimized)}
                className="p-1.5 text-white/70 hover:text-white hover:bg-white/10 rounded-lg transition"
              >
                {minimized ? <Maximize2 className="w-4 h-4" /> : <Minimize2 className="w-4 h-4" />}
              </button>
              <button
                onClick={onToggle}
                className="p-1.5 text-white/70 hover:text-white hover:bg-white/10 rounded-lg transition"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {!minimized && (
            <>
              {/* Online status bar */}
              <div className="flex items-center gap-2 px-5 py-2 bg-indigo-50 border-b border-indigo-100 flex-shrink-0">
                <span className="w-2 h-2 bg-emerald-400 rounded-full" />
                <span className="text-xs text-indigo-600 font-medium">Online · Typically replies instantly</span>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    {msg.role === 'bot' && (
                      <div className="w-7 h-7 rounded-full bg-indigo-100 flex items-center justify-center mr-2 mt-1 flex-shrink-0">
                        <Bot className="w-4 h-4 text-indigo-600" />
                      </div>
                    )}
                    <div className="max-w-[75%]">
                      <div
                        className={`px-4 py-3 rounded-2xl text-sm leading-relaxed ${
                          msg.role === 'bot'
                            ? 'bg-slate-100 text-slate-700 rounded-tl-sm'
                            : 'bg-indigo-600 text-white rounded-tr-sm'
                        }`}
                      >
                        {msg.text}
                      </div>
                      <p className={`text-xs text-slate-400 mt-1 ${msg.role === 'user' ? 'text-right' : ''}`}>
                        {msg.time}
                      </p>
                    </div>
                  </div>
                ))}

                {isTyping && (
                  <div className="flex justify-start">
                    <div className="w-7 h-7 rounded-full bg-indigo-100 flex items-center justify-center mr-2 mt-1">
                      <Bot className="w-4 h-4 text-indigo-600" />
                    </div>
                    <div className="bg-slate-100 px-4 py-3 rounded-2xl rounded-tl-sm">
                      <div className="flex gap-1 items-center">
                        <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                        <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                        <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                      </div>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Quick replies */}
              <div className="px-4 pb-2 flex gap-2 flex-wrap flex-shrink-0">
                {quickReplies.map((reply) => (
                  <button
                    key={reply}
                    onClick={() => sendMessage(reply)}
                    className="text-xs px-3 py-1.5 rounded-full bg-indigo-50 text-indigo-600 border border-indigo-100 hover:bg-indigo-100 transition whitespace-nowrap"
                  >
                    {reply}
                  </button>
                ))}
              </div>

              {/* Input */}
              <div className="px-4 pb-4 flex-shrink-0">
                <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-2xl px-4 py-2.5">
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
                    placeholder="Ask Bispy Bot anything..."
                    className="flex-1 bg-transparent text-sm text-slate-700 outline-none placeholder-slate-400"
                  />
                  <button
                    onClick={() => sendMessage()}
                    disabled={!input.trim()}
                    className="w-8 h-8 rounded-xl bg-indigo-600 text-white flex items-center justify-center hover:bg-indigo-700 disabled:opacity-40 disabled:cursor-not-allowed transition"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      )}
    </>
  );
}
