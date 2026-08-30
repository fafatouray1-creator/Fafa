import React, { useState, useRef, useEffect } from "react";
import { 
  Headphones, 
  Send, 
  Sparkles, 
  Bot, 
  User, 
  Clock, 
  PhoneCall, 
  MessageSquare, 
  HelpCircle, 
  FileCheck,
  ShieldCheck,
  Zap
} from "lucide-react";
import { SupportMessage } from "../types";

export const SupportChat: React.FC = () => {
  const [messages, setMessages] = useState<SupportMessage[]>([
    {
      id: "msg-1",
      sender: "bot",
      text: "Hello! Welcome to 24/7 Fafa Pay Support. I am your dedicated AI Financial Assistant. How can I help you with your cross-border money transfer today?",
      timestamp: "Just now",
      suggestedActions: [
        "Transfer speed to Gambia / Nigeria?",
        "How do biometric passkeys work?",
        "Are there hidden FX fees?",
        "Track transaction status"
      ]
    }
  ]);

  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = async (customText?: string) => {
    const textToSend = customText || input;
    if (!textToSend.trim() || isLoading) return;

    const userMsg: SupportMessage = {
      id: `msg-${Date.now()}`,
      sender: "user",
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    if (!customText) setInput("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/support", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: textToSend }),
      });

      const data = await response.json();

      const botMsg: SupportMessage = {
        id: `msg-${Date.now() + 1}`,
        sender: "bot",
        text: data.reply || "Fafa Pay Support is online and monitoring your transfer security.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        suggestedActions: data.suggestedActions || ["View FX Rates", "Send Money", "Security FAQ"],
        source: data.source
      };

      setMessages(prev => [...prev, botMsg]);
    } catch (err) {
      const fallbackMsg: SupportMessage = {
        id: `msg-${Date.now() + 1}`,
        sender: "bot",
        text: "Thank you for reaching Fafa Pay. All transfers are protected by AES-256 end-to-end encryption. Mobile wallet transfers (Wave, M-Pesa, Orange Money) complete in 1-2 minutes.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, fallbackMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-8 pb-12">
      
      {/* Title */}
      <div className="bg-white border border-zinc-200 rounded-3xl p-8 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2">
              <Headphones className="w-5 h-5 text-emerald-500" />
              <h1 className="text-2xl font-black uppercase tracking-tight text-zinc-900">24/7 AI Support</h1>
            </div>
            <p className="text-xs font-bold uppercase tracking-wider text-zinc-400 mt-1">
              Instant assistance on FX rates, fees, transfer speeds, and account security.
            </p>
          </div>

          <div className="flex items-center space-x-2">
            <span className="px-4 py-2 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-full text-xs font-black uppercase tracking-wider flex items-center space-x-1">
              <Zap className="w-3.5 h-3.5" />
              <span>AI Agent Online</span>
            </span>
          </div>
        </div>
      </div>

      {/* Main Chat Box */}
      <div className="bg-white border border-zinc-200 rounded-3xl p-8 shadow-sm space-y-4 flex flex-col h-[520px]">
        
        {/* Messages Stream */}
        <div className="flex-1 overflow-y-auto space-y-4 pr-2 scrollbar-none">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex flex-col ${msg.sender === "user" ? "items-end" : "items-start"}`}
            >
              <div className="flex items-center space-x-2 mb-1">
                {msg.sender === "bot" ? (
                  <div className="p-1 rounded-lg bg-black text-white">
                    <Bot className="w-3.5 h-3.5" />
                  </div>
                ) : (
                  <div className="p-1 rounded-lg bg-zinc-200 text-zinc-900">
                    <User className="w-3.5 h-3.5" />
                  </div>
                )}
                <span className="text-[10px] font-black uppercase tracking-wider text-zinc-400">
                  {msg.sender === "bot" ? "Fafa Support AI" : "You"} • {msg.timestamp}
                </span>
              </div>

              <div
                className={`max-w-[85%] rounded-2xl p-4 text-xs font-bold leading-relaxed ${
                  msg.sender === "user"
                    ? "bg-black text-white uppercase tracking-wider"
                    : "bg-zinc-50 border border-zinc-200 text-zinc-900"
                }`}
              >
                {msg.text}
              </div>

              {/* Suggested Quick Questions Chips */}
              {msg.suggestedActions && (
                <div className="flex flex-wrap gap-2 mt-3 max-w-[85%]">
                  {msg.suggestedActions.map((action, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleSend(action)}
                      className="px-3 py-1.5 bg-zinc-100 hover:bg-zinc-200 text-zinc-900 border border-zinc-200 rounded-xl text-[10px] font-black uppercase tracking-wider transition-colors text-left"
                      id={`suggested-action-${idx}`}
                    >
                      {action}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}

          {isLoading && (
            <div className="flex items-center space-x-2 text-xs font-black uppercase text-zinc-400">
              <Sparkles className="w-4 h-4 text-emerald-500 animate-spin" />
              <span>Fafa AI Assistant is typing...</span>
            </div>
          )}

          <div ref={chatEndRef} />
        </div>

        {/* Input Bar */}
        <div className="pt-4 border-t border-zinc-200 flex items-center space-x-3">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
            placeholder="Ask about rates, fees, or security..."
            className="flex-1 bg-zinc-50 border border-zinc-200 rounded-2xl px-4 py-3.5 text-xs font-black uppercase text-zinc-900 placeholder-zinc-400 focus:outline-none focus:border-black"
            id="support-chat-input"
          />

          <button
            onClick={() => handleSend()}
            disabled={!input.trim() || isLoading}
            className="p-3.5 bg-black hover:bg-zinc-800 text-white rounded-2xl disabled:opacity-50 font-black transition-all shrink-0"
            id="support-send-btn"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>

      </div>

    </div>
  );
};
