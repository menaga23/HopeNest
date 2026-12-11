import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles, MessageCircle, X, Send, Bot, User, MapPin, Heart, Calendar, ArrowRight, ShieldCheck, RefreshCw } from 'lucide-react';
import { PAN_INDIA_ORPHANAGES } from '../data/panIndiaOrphanages';
import { PAN_INDIA_CHILDREN } from '../data/panIndiaChildren';

const QUICK_PROMPTS = [
  "📍 Find orphanages in Tamil Nadu / Mumbai",
  "🧒 How do I sponsor a child?",
  "🤝 How can I volunteer to teach?",
  "📜 CARA adoption guidelines",
  "🚨 Urgent food & ration needs"
];

const AIAssistantWidget = () => {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const [messages, setMessages] = useState([
    {
      id: 'welcome-1',
      sender: 'ai',
      text: "Namaste! 🙏 I'm Maya, your HopeNest AI Guide. I can help you locate verified orphanages across India, guide you through monthly child sponsorships, explain CARA adoption rules, or plan a volunteer visit. How can I help you today?",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen, isTyping]);

  // AI Response Generator
  const generateAIResponse = (userQuery) => {
    const q = userQuery.toLowerCase().trim();

    // 1. Orphanage Search query
    const stateMatches = [
      'tamil nadu', 'maharashtra', 'karnataka', 'delhi', 'west bengal', 'kerala',
      'telangana', 'andhra pradesh', 'uttar pradesh', 'gujarat', 'rajasthan', 'punjab',
      'bihar', 'odisha', 'madhya pradesh', 'assam', 'tirunelveli', 'mumbai', 'bengaluru',
      'chennai', 'pune', 'kolkata', 'hyderabad', 'lucknow', 'jaipur', 'amritsar', 'patna', 'cuttack'
    ];

    const matchedLoc = stateMatches.find(loc => q.includes(loc));
    if (matchedLoc || q.includes('orphanage') || q.includes('care home') || q.includes('shelter')) {
      let filtered = PAN_INDIA_ORPHANAGES;
      if (matchedLoc) {
        filtered = PAN_INDIA_ORPHANAGES.filter(o => 
          (o.state && o.state.toLowerCase().includes(matchedLoc)) ||
          (o.district && o.district.toLowerCase().includes(matchedLoc)) ||
          (o.city && o.city.toLowerCase().includes(matchedLoc)) ||
          (o.name && o.name.toLowerCase().includes(matchedLoc))
        );
      }

      if (filtered.length > 0) {
        const topMatches = filtered.slice(0, 3);
        return {
          text: `Found ${filtered.length} verified Child Care Institutions ${matchedLoc ? `matching "${matchedLoc.toUpperCase()}"` : 'across India'}. Here are top registered centers:`,
          orphanages: topMatches,
          action: { label: 'Explore All 49 Orphanages', link: '/orphanages' }
        };
      }
    }

    // 2. Child Sponsorship query
    if (q.includes('sponsor') || q.includes('child') || q.includes('children') || q.includes('toddler') || q.includes('kid')) {
      let candidateKids = PAN_INDIA_CHILDREN.filter(c => c.sponsorStatus === 'available');
      if (q.includes('toddler') || q.includes('under 5')) {
        candidateKids = candidateKids.filter(c => c.age < 5);
      } else if (q.includes('girl')) {
        candidateKids = candidateKids.filter(c => c.gender === 'female');
      } else if (q.includes('boy')) {
        candidateKids = candidateKids.filter(c => c.gender === 'male');
      }

      const sample = candidateKids.slice(0, 2);
      return {
        text: "Sponsoring a child provides monthly schooling supplies, nutrition, and pediatric care. You can sponsor a child starting at ₹500/month with zero platform fees. Here are children who currently need a sponsor:",
        children: sample,
        action: { label: 'Browse All Children Profiles', link: '/children' }
      };
    }

    // 3. Adoption queries
    if (q.includes('adopt') || q.includes('cara') || q.includes('adoption')) {
      return {
        text: `In India, all legal adoptions are governed by the Central Adoption Resource Authority (CARA), Ministry of Women & Child Development.\n\nKey Process Steps:\n1. 📋 CARINGS Registration: Register online with CARA.\n2. 🏡 Home Study Report (HSR): Conducted by a recognized Specialized Adoption Agency (SAA).\n3. 👶 Child Referral: Based on seniority and preference matching.\n4. ⚖️ Court Order: Legal adoption finalization.\n\nHopeNest helps prospective parents connect with recognized Specialized Adoption Agencies across all states.`,
        action: { label: 'Submit Adoption Inquiry', link: '/adoption' }
      };
    }

    // 4. Volunteering query
    if (q.includes('volunteer') || q.includes('teach') || q.includes('visit') || q.includes('time')) {
      return {
        text: "Volunteering is one of the most rewarding ways to support! You can book weekend visits to verified orphanages to teach mathematics, drawing, storytelling, coding, or spend quality time with the children.\n\nAll visit requests are reviewed and approved by the orphanage administration for child safety.",
        action: { label: 'Schedule Volunteer Visit', link: '/volunteer' }
      };
    }

    // 5. Urgent needs / ration
    if (q.includes('need') || q.includes('food') || q.includes('ration') || q.includes('donate') || q.includes('money')) {
      return {
        text: "Orphanages regularly need high-priority supplies including dry rations (basmati rice, lentils, milk powder), school books, winter blankets, and first-aid kits. You can contribute monetary aid or sponsor item deliveries directly.",
        action: { label: 'Donate to Verified Needs', link: '/donate' }
      };
    }

    // Default Fallback
    return {
      text: "HopeNest is a non-profit child welfare platform connecting 49 verified orphanages and 115+ children across India with caring sponsors, donors, and volunteers. You can ask me to search care homes in your state, browse children profiles, or guide you through adoption and volunteering!",
      action: { label: 'View Our Impact Report', link: '/impact' }
    };
  };

  const handleSend = (textToSend = input) => {
    const trimmed = textToSend.trim();
    if (!trimmed) return;

    const userMessage = {
      id: 'msg-' + Date.now(),
      sender: 'user',
      text: trimmed,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    // Simulate intelligent streaming response
    setTimeout(() => {
      const reply = generateAIResponse(trimmed);
      const aiMessage = {
        id: 'msg-ai-' + Date.now(),
        sender: 'ai',
        text: reply.text,
        orphanages: reply.orphanages,
        children: reply.children,
        action: reply.action,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, aiMessage]);
      setIsTyping(false);
    }, 650);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleClearChat = () => {
    setMessages([
      {
        id: 'welcome-reset',
        sender: 'ai',
        text: "Chat cleared! How else can I assist you with HopeNest care homes, children, or volunteering?",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);
  };

  return (
    <>
      {/* Floating Trigger Pill Button */}
      <div className="fixed bottom-6 right-6 z-50 print:hidden">
        {!isOpen && (
          <button
            onClick={() => setIsOpen(true)}
            className="flex items-center gap-2.5 px-5 py-3.5 bg-gradient-to-r from-hn-primary to-hn-accent text-white rounded-full shadow-2xl hover:scale-105 active:scale-95 transition-all duration-300 group border-2 border-white/20"
            title="Open HopeNest AI Assistant"
          >
            <div className="relative">
              <Sparkles className="w-5 h-5 text-amber-200 animate-spin-slow" />
              <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-emerald-400 rounded-full border border-white animate-ping" />
            </div>
            <div className="text-left">
              <span className="text-[11px] font-bold block leading-none">HopeNest AI</span>
              <span className="text-[9px] text-white/80 leading-none">Ask Maya • Online</span>
            </div>
          </button>
        )}
      </div>

      {/* Chat Window Modal */}
      {isOpen && (
        <div className="fixed bottom-6 right-4 sm:right-6 w-[92vw] sm:w-[420px] h-[580px] max-h-[85vh] bg-hn-white dark:bg-hn-dark rounded-3xl shadow-2xl border border-hn-secondary/40 dark:border-hn-dark/40 z-50 flex flex-col overflow-hidden transition-all duration-300 animate-in fade-in slide-in-from-bottom-4">
          
          {/* Header */}
          <div className="p-4 bg-gradient-to-r from-hn-primary via-hn-primary/95 to-hn-accent text-white flex items-center justify-between shadow-md">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/30 text-white font-bold text-sm shadow">
                ✨
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <h3 className="font-serif font-bold text-sm text-white">HopeNest AI Guide</h3>
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                </div>
                <p className="text-[10px] text-white/80">Maya • Pan-India Orphanage Navigator</p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                onClick={handleClearChat}
                className="p-1.5 hover:bg-white/20 rounded-xl text-white/80 hover:text-white transition-colors"
                title="Restart chat"
              >
                <RefreshCw className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 hover:bg-white/20 rounded-xl text-white transition-colors"
                title="Close chat"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Quick Prompts Bar */}
          <div className="px-3 py-2 bg-hn-secondary/25 dark:bg-hn-dark/40 border-b border-hn-secondary/20 flex gap-1.5 overflow-x-auto no-scrollbar">
            {QUICK_PROMPTS.map((prompt, idx) => (
              <button
                key={idx}
                onClick={() => handleSend(prompt.replace(/^[^\w]+/, ''))}
                className="text-[10px] font-semibold px-2.5 py-1 rounded-full bg-hn-white dark:bg-hn-dark/60 text-hn-dark/80 dark:text-hn-secondary/80 border border-hn-secondary/40 whitespace-nowrap hover:border-hn-primary hover:text-hn-primary transition-all shrink-0 shadow-2xs"
              >
                {prompt}
              </button>
            ))}
          </div>

          {/* Messages Scroll Area */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3.5 bg-hn-white/60 dark:bg-hn-dark/80">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-2.5 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {msg.sender === 'ai' && (
                  <div className="w-7 h-7 rounded-full bg-hn-primary/15 text-hn-primary flex items-center justify-center shrink-0 text-xs font-bold mt-0.5">
                    🤖
                  </div>
                )}

                <div className={`max-w-[85%] space-y-2`}>
                  <div
                    className={`p-3.5 rounded-2xl text-xs leading-relaxed shadow-xs ${
                      msg.sender === 'user'
                        ? 'bg-hn-primary text-white rounded-br-xs'
                        : 'bg-hn-secondary/30 dark:bg-hn-dark/50 text-hn-dark dark:text-hn-white border border-hn-secondary/35 dark:border-hn-dark/40 rounded-bl-xs'
                    }`}
                  >
                    <p className="whitespace-pre-line">{msg.text}</p>
                    <span className={`text-[9px] block text-right mt-1.5 ${msg.sender === 'user' ? 'text-white/70' : 'text-hn-dark/40 dark:text-hn-secondary/40'}`}>
                      {msg.timestamp}
                    </span>
                  </div>

                  {/* Optional Child Cards inside AI Message */}
                  {msg.children && msg.children.length > 0 && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                      {msg.children.map(child => (
                        <div 
                          key={child._id}
                          onClick={() => {
                            setIsOpen(false);
                            navigate(`/sponsor?childId=${child._id}`);
                          }}
                          className="p-2.5 rounded-xl bg-hn-white dark:bg-hn-dark/90 border border-hn-secondary/40 shadow-xs cursor-pointer hover:border-hn-primary transition-all flex items-center gap-2.5"
                        >
                          <img 
                            src={child.photo} 
                            alt={child.firstName} 
                            className="w-11 h-11 rounded-lg object-cover shrink-0"
                          />
                          <div className="overflow-hidden">
                            <h4 className="font-bold text-xs text-hn-dark dark:text-hn-white truncate">{child.firstName}</h4>
                            <p className="text-[10px] text-hn-dark/60 dark:text-hn-secondary/60">Age {child.age} • {child.gender}</p>
                            <span className="text-[9px] font-bold text-hn-accent block mt-0.5 truncate">
                              🏠 {child.orphanageId?.name}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Optional Orphanage Cards inside AI Message */}
                  {msg.orphanages && msg.orphanages.length > 0 && (
                    <div className="space-y-1.5 pt-1">
                      {msg.orphanages.map(orph => (
                        <div 
                          key={orph._id}
                          className="p-2.5 rounded-xl bg-hn-white dark:bg-hn-dark/90 border border-hn-secondary/40 shadow-xs text-xs space-y-1"
                        >
                          <div className="flex justify-between items-start gap-1">
                            <h4 className="font-bold text-hn-dark dark:text-hn-white leading-tight">{orph.name}</h4>
                            <span className="text-[9px] font-bold px-1.5 py-0.5 bg-emerald-500/10 text-emerald-600 rounded">Verified</span>
                          </div>
                          <p className="text-[10px] text-hn-dark/60 dark:text-hn-secondary/60">
                            📍 {orph.district || orph.city}, {orph.state} • Cap: {orph.capacity}
                          </p>
                          <div className="pt-1 flex gap-2">
                            <button
                              onClick={() => {
                                setIsOpen(false);
                                navigate(`/children?orphanageId=${orph._id}`);
                              }}
                              className="text-[10px] font-bold text-hn-primary hover:underline"
                            >
                              View Children →
                            </button>
                            <button
                              onClick={() => {
                                setIsOpen(false);
                                navigate(`/volunteer?orphanageId=${orph._id}`);
                              }}
                              className="text-[10px] font-bold text-hn-accent hover:underline"
                            >
                              Volunteer Visit →
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Optional Action Pill Link */}
                  {msg.action && (
                    <button
                      onClick={() => {
                        setIsOpen(false);
                        navigate(msg.action.link);
                      }}
                      className="w-full py-1.5 px-3 rounded-xl bg-hn-primary/10 hover:bg-hn-primary/20 text-hn-primary text-xs font-bold flex items-center justify-center gap-1.5 transition-colors border border-hn-primary/20"
                    >
                      <span>{msg.action.label}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                {msg.sender === 'user' && (
                  <div className="w-7 h-7 rounded-full bg-hn-primary text-white flex items-center justify-center shrink-0 text-xs font-bold mt-0.5">
                    <User className="w-3.5 h-3.5" />
                  </div>
                )}
              </div>
            ))}

            {isTyping && (
              <div className="flex gap-2.5 items-center text-xs text-hn-dark/50 dark:text-hn-secondary/50">
                <div className="w-7 h-7 rounded-full bg-hn-primary/15 text-hn-primary flex items-center justify-center shrink-0">
                  <Bot className="w-4 h-4 animate-bounce" />
                </div>
                <div className="p-3 bg-hn-secondary/30 dark:bg-hn-dark/50 rounded-2xl flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-hn-primary animate-pulse" />
                  <span className="w-1.5 h-1.5 rounded-full bg-hn-primary animate-pulse delay-150" />
                  <span className="w-1.5 h-1.5 rounded-full bg-hn-primary animate-pulse delay-300" />
                  <span className="text-[11px] ml-1 font-medium">Maya is searching HopeNest records...</span>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input Bar */}
          <div className="p-3 bg-hn-white dark:bg-hn-dark border-t border-hn-secondary/30 flex items-center gap-2">
            <input
              type="text"
              placeholder="Ask about orphanages, children, CARA adoption..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              className="flex-1 px-3.5 py-2.5 bg-hn-secondary/20 dark:bg-hn-dark/50 border border-hn-secondary/40 dark:border-hn-dark/40 rounded-xl text-xs focus:outline-none focus:border-hn-primary text-hn-dark dark:text-white"
            />
            <button
              onClick={() => handleSend()}
              disabled={!input.trim()}
              className="p-2.5 bg-hn-primary hover:bg-hn-primary/95 disabled:opacity-40 text-white rounded-xl transition-all shadow-sm shrink-0"
              title="Send message"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>

        </div>
      )}
    </>
  );
};

export default AIAssistantWidget;
