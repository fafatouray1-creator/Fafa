import React from "react";
import { DeviceView, ActiveTab } from "../types";
import { Send, Home, TrendingUp, History, Users, Headphones, ShieldCheck, Wifi, Battery, Signal } from "lucide-react";

interface DeviceFrameProps {
  deviceView: DeviceView;
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  children: React.ReactNode;
}

export const DeviceFrame: React.FC<DeviceFrameProps> = ({
  deviceView,
  activeTab,
  setActiveTab,
  children
}) => {
  if (deviceView === "desktop") {
    return <div className="min-h-screen bg-zinc-50 text-zinc-900 font-sans">{children}</div>;
  }

  return (
    <div className="min-h-screen bg-zinc-100 py-8 px-4 flex flex-col items-center justify-center font-sans">
      
      {/* Mobile Device Container Frame */}
      <div 
        className={`relative w-full max-w-[410px] bg-zinc-50 border-8 ${
          deviceView === "ios" ? "border-black rounded-[50px] shadow-2xl" : "border-black rounded-[40px] shadow-2xl"
        } overflow-hidden text-zinc-900 flex flex-col h-[850px] transition-all`}
      >
        
        {/* Mobile Phone Top Bar / Dynamic Island */}
        <div className="bg-white border-b border-zinc-100 px-6 pt-3 pb-2 flex items-center justify-between text-xs font-black text-zinc-900 select-none z-30 shrink-0">
          <span className="font-black text-xs">09:41</span>
          
          {deviceView === "ios" ? (
            <div className="w-24 h-5 bg-black rounded-full flex items-center justify-center space-x-1">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            </div>
          ) : (
            <div className="w-3.5 h-3.5 rounded-full bg-black border border-zinc-200" />
          )}

          <div className="flex items-center space-x-1.5 text-zinc-900">
            <Signal className="w-3.5 h-3.5" />
            <Wifi className="w-3.5 h-3.5" />
            <Battery className="w-4 h-4 text-emerald-600" />
          </div>
        </div>

        {/* Scrollable Content inside App View */}
        <div className="flex-1 overflow-y-auto px-4 py-4 scrollbar-none space-y-4">
          {children}
        </div>

        {/* Bottom Mobile App Navigation Bar */}
        <div className="bg-white border-t border-zinc-200 px-3 py-3 flex items-center justify-around z-30 shrink-0">
          <button
            onClick={() => setActiveTab("dashboard")}
            className={`flex flex-col items-center space-y-1 text-[10px] font-black uppercase tracking-wider transition-colors ${
              activeTab === "dashboard" ? "text-zinc-900 font-black" : "text-zinc-400"
            }`}
          >
            <Home className="w-4 h-4" />
            <span>Home</span>
          </button>

          <button
            onClick={() => setActiveTab("send")}
            className={`flex flex-col items-center space-y-1 text-[10px] font-black uppercase tracking-wider transition-colors ${
              activeTab === "send" ? "text-zinc-900 font-black" : "text-zinc-400"
            }`}
          >
            <Send className="w-4 h-4" />
            <span>Send</span>
          </button>

          <button
            onClick={() => setActiveTab("converter")}
            className={`flex flex-col items-center space-y-1 text-[10px] font-black uppercase tracking-wider transition-colors ${
              activeTab === "converter" ? "text-zinc-900 font-black" : "text-zinc-400"
            }`}
          >
            <TrendingUp className="w-4 h-4" />
            <span>Rates</span>
          </button>

          <button
            onClick={() => setActiveTab("history")}
            className={`flex flex-col items-center space-y-1 text-[10px] font-black uppercase tracking-wider transition-colors ${
              activeTab === "history" ? "text-zinc-900 font-black" : "text-zinc-400"
            }`}
          >
            <History className="w-4 h-4" />
            <span>History</span>
          </button>

          <button
            onClick={() => setActiveTab("security")}
            className={`flex flex-col items-center space-y-1 text-[10px] font-black uppercase tracking-wider transition-colors ${
              activeTab === "security" ? "text-zinc-900 font-black" : "text-zinc-400"
            }`}
          >
            <ShieldCheck className="w-4 h-4" />
            <span>Vault</span>
          </button>
        </div>

        {/* iOS Home Indicator Bar */}
        {deviceView === "ios" && (
          <div className="bg-white pb-2 pt-1 flex justify-center shrink-0">
            <div className="w-32 h-1 bg-zinc-300 rounded-full" />
          </div>
        )}

      </div>
    </div>
  );
};
