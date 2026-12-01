import React, { useEffect, useRef, useState } from 'react';
import { MessageSquare, X, Send, Trash2, AlertCircle, Bot } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
}

const SUGGESTED_QUESTIONS = [
  'Tell me about the Sliver Monitoring project',
  'How does Stockout Risk Prediction work?',
  'What is Intezar studying at BZU?',
  'How can I contact Intezar?',
];

export function PortfolioChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'model',
      text: "Hello! I'm Intezar Mehdi's portfolio assistant. Ask me about his mathematics background at CASPAM, Mahmood Group internship, projects, or technical skills.",
    },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [lastPrompt, setLastPrompt] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen, isLoading]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen]);

  const sendMessage = async (textToSend: string, skipAppendUser = false) => {
    const trimmed = textToSend.trim();
    if (!trimmed || isLoading) return;

    setErrorMsg(null);
    setLastPrompt(trimmed);

    const historyPayload = messages
      .filter((m) => m.id !== 'welcome')
      .map((m) => ({ role: m.role, text: m.text }));

    if (!skipAppendUser) {
      const userMsg: ChatMessage = {
        id: `u-${Date.now()}`,
        role: 'user',
        text: trimmed,
      };
      setMessages((prev) => [...prev, userMsg]);
      setInput('');
    }
    setIsLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: trimmed,
          history: historyPayload,
        }),
      });

      const data = (await res.json().catch(() => ({}))) as {
        reply?: string;
        error?: string;
      };

      if (!res.ok || !data.reply) {
        setErrorMsg(
          data.error ||
            'Unable to reach the portfolio assistant right now. Please try again.'
        );
        return;
      }

      setLastPrompt(null);
      setMessages((prev) => [
        ...prev,
        {
          id: `m-${Date.now()}`,
          role: 'model',
          text: data.reply!,
        },
      ]);
    } catch {
      setErrorMsg(
        'Network error while contacting the assistant. Please check your connection and try again.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  const handleClear = () => {
    setErrorMsg(null);
    setLastPrompt(null);
    setMessages([
      {
        id: 'welcome',
        role: 'model',
        text: "Hello! I'm Intezar Mehdi's portfolio assistant. Ask me about his mathematics background at CASPAM, Mahmood Group internship, projects, or technical skills.",
      },
    ]);
  };

  return (
    <div className="fixed bottom-5 right-5 z-40">
      <AnimatePresence>
        {isOpen && (
          <motion.section
            key="chat-panel"
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.96 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            aria-label="Portfolio Assistant Chat"
            className="mb-3 w-[calc(100vw-2.5rem)] sm:w-[390px] h-[510px] max-h-[75vh] rounded-2xl bg-white/95 backdrop-blur-md border border-[#D8D2F2] shadow-2xl shadow-[#7557F5]/15 flex flex-col overflow-hidden"
          >
            {/* Chat Header */}
            <div className="px-4 py-3.5 bg-gradient-to-r from-[#7557F5] to-[#8E74FA] text-white flex items-center justify-between gap-3 shrink-0">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-8 h-8 rounded-lg bg-white/15 flex items-center justify-center shrink-0">
                  <Bot className="w-4 h-4 text-white" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-display text-sm font-bold truncate">
                    Portfolio Assistant
                  </h3>
                  <p className="text-[11px] text-[#EDE8FF] truncate">
                    Ask about projects, skills &amp; experience
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={handleClear}
                  aria-label="Clear chat conversation"
                  className="inline-flex items-center justify-center w-8 h-8 rounded-lg text-white/85 hover:text-white hover:bg-white/15 transition-colors cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Close portfolio assistant"
                  className="inline-flex items-center justify-center w-8 h-8 rounded-lg text-white/85 hover:text-white hover:bg-white/15 transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#F8F7FC]/60">
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                  className={`flex ${
                    msg.role === 'user' ? 'justify-end' : 'justify-start'
                  }`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed whitespace-pre-wrap ${
                      msg.role === 'user'
                        ? 'bg-[#7557F5] text-white rounded-br-sm'
                        : 'bg-white border border-[#E6E2F8] text-[#202033] rounded-bl-sm shadow-xs'
                    }`}
                  >
                    {msg.text}
                  </div>
                </motion.div>
              ))}

              {isLoading && (
                <div className="flex justify-start">
                  <div className="rounded-2xl rounded-bl-sm bg-white border border-[#E6E2F8] px-4 py-3 flex items-center gap-1.5">
                    <motion.span
                      className="w-1.5 h-1.5 rounded-full bg-[#7557F5]"
                      animate={{ opacity: [0.3, 1, 0.3] }}
                      transition={{ repeat: Infinity, duration: 0.9, delay: 0 }}
                    />
                    <motion.span
                      className="w-1.5 h-1.5 rounded-full bg-[#7557F5]"
                      animate={{ opacity: [0.3, 1, 0.3] }}
                      transition={{ repeat: Infinity, duration: 0.9, delay: 0.2 }}
                    />
                    <motion.span
                      className="w-1.5 h-1.5 rounded-full bg-[#7557F5]"
                      animate={{ opacity: [0.3, 1, 0.3] }}
                      transition={{ repeat: Infinity, duration: 0.9, delay: 0.4 }}
                    />
                  </div>
                </div>
              )}

              {errorMsg && (
                <div
                  role="alert"
                  className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs text-rose-700 space-y-2"
                >
                  <div className="flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{errorMsg}</span>
                  </div>
                  {lastPrompt && (
                    <button
                      type="button"
                      onClick={() => sendMessage(lastPrompt, true)}
                      className="inline-flex items-center rounded-lg bg-white border border-rose-200 px-2.5 py-1 text-xs font-medium text-rose-700 hover:bg-rose-100 transition-colors cursor-pointer"
                    >
                      Retry
                    </button>
                  )}
                </div>
              )}

              {messages.length === 1 && !isLoading && (
                <div className="pt-2 space-y-1.5">
                  <p className="text-[11px] font-medium text-[#5B5B76]">
                    Suggested questions
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {SUGGESTED_QUESTIONS.map((q) => (
                      <button
                        key={q}
                        type="button"
                        onClick={() => sendMessage(q)}
                        className="text-left rounded-lg bg-white border border-[#D8D2F2] px-2.5 py-1.5 text-xs text-[#3C3C56] hover:border-[#7557F5] hover:text-[#7557F5] transition-colors cursor-pointer"
                      >
                        {q}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Input Form */}
            <form
              onSubmit={handleSubmit}
              className="p-3 bg-white border-t border-[#EDE8FF] flex items-center gap-2 shrink-0"
            >
              <label htmlFor="chatbot-message-input" className="sr-only">
                Ask a question about Intezar Mehdi
              </label>
              <input
                id="chatbot-message-input"
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about projects or skills..."
                maxLength={1000}
                disabled={isLoading}
                className="flex-1 rounded-xl border border-[#D8D2F2] bg-[#F8F7FC] px-3.5 py-2.5 text-sm text-[#202033] placeholder:text-[#7A7A96] focus:outline-none focus:ring-2 focus:ring-[#7557F5] focus:bg-white disabled:opacity-60"
              />
              <button
                type="submit"
                disabled={isLoading || !input.trim()}
                aria-label="Send message to assistant"
                className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#7557F5] text-white hover:bg-[#6444EE] disabled:opacity-50 disabled:cursor-not-allowed transition-colors shrink-0 cursor-pointer"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Floating Toggle Button */}
      <div className="flex justify-end">
        <motion.button
          type="button"
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label={isOpen ? 'Close portfolio assistant' : 'Open portfolio assistant'}
          aria-expanded={isOpen}
          className="inline-flex items-center gap-2.5 rounded-2xl bg-gradient-to-r from-[#7557F5] to-[#8E74FA] px-4 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#7557F5]/30 hover:shadow-xl transition-shadow cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7557F5] focus-visible:ring-offset-2"
        >
          {isOpen ? (
            <X className="w-5 h-5" aria-hidden="true" />
          ) : (
            <MessageSquare className="w-5 h-5" aria-hidden="true" />
          )}
          <span className="hidden sm:inline whitespace-nowrap">
            {isOpen ? 'Close Assistant' : 'Ask Assistant'}
          </span>
        </motion.button>
      </div>
    </div>
  );
}
