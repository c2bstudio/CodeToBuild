import React, { useState, useRef, useEffect } from 'react';
import { findBestMatch, QUICK_STARTER_PROMPTS } from './chatKnowledge';
import { dispatchLead, openScheduleModal } from '../../lib/leadAutomation';

/**
 * ChatBot Component for C2B Studio
 * 
 * - 100% Client-Side Knowledge Base (Zero API keys required)
 * - Instant intelligent intent matching with zero latency
 * - Interactive suggestion chips (single-tap on mobile)
 * - Built-in Lead Capture Form
 * - Full Dark Theme & Mobile-optimized bottom drawer
 */
export default function ChatBot({ isVisible = true }) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'bot',
      text: "Hi! Welcome to **C2B Studio**.\n\nHow can we help you today? Feel free to ask about our services, capabilities, timeline, or how to get started on your project.",
      options: ["What services do you provide?", "Tell me about Web Applications", "Schedule a discovery call"],
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [leadMode, setLeadMode] = useState(false);
  const [leadData, setLeadData] = useState({ name: '', email: '', message: '' });
  const [leadSubmitted, setLeadSubmitted] = useState(false);
  const [showNudge, setShowNudge] = useState(false);

  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  // Proactive nudge after 22s if chat hasn't been opened or dismissed
  useEffect(() => {
    if (isOpen) {
      setShowNudge(false);
      return;
    }
    try {
      if (sessionStorage.getItem('c2b_chat_nudge_dismissed') === 'true') return;
    } catch {
      // ignore
    }

    const timer = setTimeout(() => {
      setShowNudge(true);
    }, 22000);
    return () => clearTimeout(timer);
  }, [isOpen]);

  // Auto-scroll to bottom whenever messages update
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen, isTyping]);

  // Handle User Input Submission
  const handleSendMessage = (textToSend) => {
    const query = typeof textToSend === 'string' ? textToSend : inputText;
    if (!query.trim()) return;

    const userMessage = {
      id: Date.now(),
      sender: 'user',
      text: query.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputText('');
    setIsTyping(true);

    // Direct booking modal trigger when user asks to schedule a call
    if (
      query.toLowerCase().includes('schedule a discovery call') ||
      query.toLowerCase().includes('book a call')
    ) {
      setTimeout(() => {
        setIsTyping(false);
        openScheduleModal('Web Applications');
        setMessages((prev) => [
          ...prev,
          {
            id: Date.now() + 1,
            sender: 'bot',
            text: "I've opened our **15-Min Discovery Call Scheduler** for you! Pick any open slot that works best, or leave your details right here.",
            options: ["Leave my contact details", "What services do you provide?"],
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          },
        ]);
      }, 350);
      return;
    }

    // If user clicked or typed lead contact
    if (query.toLowerCase().includes("leave my contact") || query.toLowerCase().includes("contact details")) {
      setTimeout(() => {
        setIsTyping(false);
        setLeadMode(true);
        setMessages((prev) => [
          ...prev,
          {
            id: Date.now() + 1,
            sender: 'bot',
            text: "Great! Please fill in your name and email below, and our team will prepare a tailored proposal for your project.",
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          },
        ]);
      }, 500);
      return;
    }

    // Realistic typing delay for humanized feel (350ms - 500ms)
    setTimeout(() => {
      const match = findBestMatch(query);
      setIsTyping(false);

      const botMessage = {
        id: Date.now() + 1,
        sender: 'bot',
        text: match ? match.response : "I'm here to help with anything about C2B Studio. Feel free to ask about our design, development, or automation capabilities!",
        options: match ? match.followUpOptions : QUICK_STARTER_PROMPTS.slice(0, 3),
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, botMessage]);
    }, 450);
  };

  const handleLeadSubmit = async (e) => {
    e.preventDefault();
    if (!leadData.name || !leadData.email) return;

    setLeadSubmitted(true);
    setLeadMode(false);

    await dispatchLead({
      name: leadData.name,
      email: leadData.email,
      message: leadData.message || 'Discovery consultation request from AI Chatbot',
      source: 'C2B Studio Floating AI ChatBot',
    });

    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 2,
          sender: 'bot',
          text: `Thank you, **${leadData.name}**! 🎉\n\nWe received your details (**${leadData.email}**). Our engineering leads will review your inquiry and connect with you directly within 24 hours.`,
          options: ["What services do you provide?", "How does your process work?"],
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
      setLeadData({ name: '', email: '', message: '' });
      setLeadSubmitted(false);
    }, 400);
  };

  // Helper to render bold markdown and newlines cleanly
  const renderFormattedText = (content) => {
    const lines = content.split('\n');
    return lines.map((line, idx) => {
      // Replace **bold** with strong
      const parts = line.split(/(\*\*.*?\*\*)/g);
      return (
        <React.Fragment key={idx}>
          {parts.map((part, pIdx) => {
            if (part.startsWith('**') && part.endsWith('**')) {
              return (
                <strong key={pIdx} className="text-white font-semibold">
                  {part.slice(2, -2)}
                </strong>
              );
            }
            if (part.startsWith('* ') || part.startsWith('- ')) {
              return (
                <span key={pIdx} className="flex items-start gap-1.5 pl-1.5">
                  <span className="text-coral font-bold">•</span>
                  <span>{part.slice(2)}</span>
                </span>
              );
            }
            return part;
          })}
          {idx < lines.length - 1 && <br />}
        </React.Fragment>
      );
    });
  };

  if (!isVisible) return null;

  return (
    <>
      {/* =========================================================================
          FLOATING LAUNCHER BUTTON (Bottom-Right)
         ========================================================================= */}
      <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 flex items-center gap-2.5 pointer-events-auto">
        {showNudge && !isOpen && (
          <div className="hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#16161A]/95 border border-white/15 backdrop-blur-xl shadow-xl text-xs text-zinc-200 animate-fadeIn">
            <button
              type="button"
              onClick={() => {
                setShowNudge(false);
                setIsOpen(true);
              }}
              className="hover:text-coral transition-colors cursor-pointer whitespace-nowrap"
            >
              Need a timeline or estimate? <span className="text-coral font-medium">Ask me →</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setShowNudge(false);
                try {
                  sessionStorage.setItem('c2b_chat_nudge_dismissed', 'true');
                } catch {
                  // ignore
                }
              }}
              className="text-zinc-500 hover:text-white cursor-pointer"
              aria-label="Dismiss chat prompt"
            >
              ✕
            </button>
          </div>
        )}
        {/* Circular Floating Action Button: Reduced size on mobile (w-11 h-11), larger icon (w-7.5 h-7.5) */}
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className={`relative group w-11 h-11 sm:w-14 sm:h-14 rounded-full flex items-center justify-center transition-all duration-300 shadow-2xl active:scale-95 cursor-pointer ${
            isOpen 
              ? 'bg-[#222222] border border-white/20 text-white' 
              : 'bg-coral text-white shadow-coral-glow hover:shadow-coral-glow-lg hover:scale-105'
          }`}
          aria-label="Toggle AI Chat"
        >
          {isOpen ? (
            <svg className="w-4 h-4 sm:w-5 sm:h-5 transition-transform duration-200 group-hover:rotate-90" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <img 
              src="/bot-icon.png" 
              alt="ChatBot" 
              width="30"
              height="30"
              loading="lazy"
              decoding="async"
              className="w-7.5 h-7.5 sm:w-7.5 sm:h-7.5 object-contain brightness-0 invert transition-transform duration-200 group-hover:scale-110 select-none pointer-events-none"
            />
          )}
        </button>
      </div>

      {/* =========================================================================
          CHAT WINDOW PANEL
          - Apple Liquid Glass UI style
          - Minimal compact floating card for mobile and desktop
         ========================================================================= */}
      {isOpen && (
        <div 
          className="fixed z-50 inset-x-4 bottom-20 h-[440px] max-h-[70vh] sm:top-auto sm:inset-x-auto sm:right-6 sm:bottom-24 sm:w-[340px] sm:h-[460px] sm:max-h-[72vh] flex flex-col rounded-3xl bg-[#141414]/75 backdrop-blur-3xl border border-white/[0.16] shadow-[inset_0_1px_1px_rgba(255,255,255,0.22),0_24px_60px_rgba(0,0,0,0.7)] overflow-hidden transition-all duration-300 animate-in fade-in zoom-in-95 pointer-events-auto"
        >
          {/* Frosted Glass Header */}
          <div className="w-full px-4 py-3 border-b border-white/[0.10] bg-white/[0.04] backdrop-blur-md flex items-center justify-between flex-shrink-0 select-none">
            <div className="flex items-center gap-2.5">
              {/* Logo Profile Avatar */}
              <div className="relative w-8 h-8 rounded-full bg-white/[0.08] border border-white/[0.15] flex items-center justify-center overflow-hidden flex-shrink-0 shadow-[inset_0_1px_1px_rgba(255,255,255,0.2)]">
                <img
                  src="/favicon.png"
                  alt="C2B Studio Logo"
                  width="32"
                  height="32"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-contain p-1 select-none"
                />
                <span className="absolute bottom-0 right-0 w-2 h-2 rounded-full bg-emerald-400 border border-[#141414]" />
              </div>

              <div className="flex flex-col">
                <span className="text-xs sm:text-[13px] font-semibold text-white tracking-wide">
                  C2B AI Assistant
                </span>
                <span className="text-[10px] text-emerald-400 font-medium">
                  Online
                </span>
              </div>
            </div>

            {/* Clean Close Button */}
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="p-1.5 text-white/50 hover:text-white rounded-xl hover:bg-white/[0.08] transition-colors cursor-pointer"
              aria-label="Close"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Messages Scroll Area */}
          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3.5 scrollbar-thin scrollbar-thumb-white/10 text-xs sm:text-[13px]">
            {messages.map((msg) => {
              const isUser = msg.sender === 'user';
              return (
                <div
                  key={msg.id}
                  className={`flex flex-col ${isUser ? 'items-end' : 'items-start'} space-y-1`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 leading-relaxed ${
                      isUser
                        ? 'bg-coral/95 backdrop-blur-sm text-white shadow-coral-glow rounded-br-sm'
                        : 'bg-white/[0.08] backdrop-blur-md text-white/90 border border-white/[0.12] shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] rounded-bl-sm'
                    }`}
                  >
                    {renderFormattedText(msg.text)}
                  </div>

                  <span className="text-[9px] text-white/35 px-1 select-none">
                    {msg.timestamp}
                  </span>

                  {/* Clean unbordered, background-free question text links */}
                  {!isUser && msg.options && msg.options.length > 0 && (
                    <div className="flex flex-col items-start gap-1 pt-1 max-w-[95%]">
                      {msg.options.map((opt, optIdx) => (
                        <button
                          key={optIdx}
                          type="button"
                          onClick={() => handleSendMessage(opt)}
                          className="text-left text-[11.5px] text-coral hover:text-coral-hover hover:underline transition-all py-0.5 px-0 select-none cursor-pointer flex items-center gap-1.5 font-normal group bg-transparent border-none"
                        >
                          <span className="text-[10px] opacity-75 group-hover:translate-x-0.5 transition-transform">↗</span>
                          <span>{opt}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}

            {/* Frosted Glass Typing Indicator */}
            {isTyping && (
              <div className="flex items-center gap-1.5 px-3 py-2 rounded-2xl bg-white/[0.08] backdrop-blur-md border border-white/[0.10] shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] w-16">
                <span className="w-1.5 h-1.5 rounded-full bg-coral animate-bounce" style={{ animationDelay: '0ms' }} />
                <span className="w-1.5 h-1.5 rounded-full bg-coral animate-bounce" style={{ animationDelay: '150ms' }} />
                <span className="w-1.5 h-1.5 rounded-full bg-coral animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            )}

            {/* Lead Capture Interactive Form Card (Apple Glass) */}
            {leadMode && (
              <div className="w-full p-4 rounded-2xl bg-white/[0.07] backdrop-blur-xl border border-white/15 shadow-[inset_0_1px_1px_rgba(255,255,255,0.15),0_12px_32px_rgba(0,0,0,0.5)] animate-fade-in mt-2">
                <div className="flex items-center justify-between pb-2 mb-2 border-b border-white/[0.10]">
                  <span className="text-xs font-semibold text-white">Let's Connect</span>
                  <button 
                    onClick={() => setLeadMode(false)}
                    className="text-white/40 hover:text-white text-xs"
                  >
                    ✕
                  </button>
                </div>
                <form onSubmit={handleLeadSubmit} className="space-y-2">
                  <input
                    type="text"
                    required
                    placeholder="Your Name"
                    value={leadData.name}
                    onChange={(e) => setLeadData({ ...leadData, name: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-white/[0.06] border border-white/[0.12] text-xs text-white placeholder-white/35 focus:outline-none focus:border-white/30 focus:bg-white/[0.09] transition-colors"
                  />
                  <input
                    type="email"
                    required
                    placeholder="Your Email"
                    value={leadData.email}
                    onChange={(e) => setLeadData({ ...leadData, email: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-white/[0.06] border border-white/[0.12] text-xs text-white placeholder-white/35 focus:outline-none focus:border-white/30 focus:bg-white/[0.09] transition-colors"
                  />
                  <textarea
                    rows={2}
                    placeholder="Project details (optional)"
                    value={leadData.message}
                    onChange={(e) => setLeadData({ ...leadData, message: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-white/[0.06] border border-white/[0.12] text-xs text-white placeholder-white/35 focus:outline-none focus:border-white/30 focus:bg-white/[0.09] transition-colors resize-none"
                  />
                  <button
                    type="submit"
                    className="w-full py-2 rounded-xl bg-coral hover:bg-coral-hover text-white font-semibold text-xs transition-all shadow-coral-glow cursor-pointer active:scale-[0.98]"
                  >
                    Submit Details
                  </button>
                </form>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Frosted Glass Input Form Bar */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage(inputText);
            }}
            className="p-3 bg-white/[0.03] backdrop-blur-md border-t border-white/[0.10] flex items-center gap-2 flex-shrink-0"
          >
            <input
              ref={inputRef}
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Ask anything about C2B Studio..."
              className="flex-1 bg-white/[0.06] border border-white/[0.14] rounded-xl px-3.5 py-2 text-xs text-white placeholder-white/40 focus:outline-none focus:border-white/30 focus:bg-white/[0.09] transition-colors"
            />

            <button
              type="submit"
              disabled={!inputText.trim()}
              className="w-8 h-8 rounded-xl bg-coral hover:bg-coral-hover disabled:opacity-30 disabled:hover:bg-coral text-white flex items-center justify-center transition-all duration-200 shadow-coral-glow active:scale-95 flex-shrink-0 cursor-pointer"
              aria-label="Send Message"
            >
              <svg className="w-4 h-4 translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </button>
          </form>
        </div>
      )}
    </>
  );
}
