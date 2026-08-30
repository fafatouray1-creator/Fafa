import React, { useState } from "react";
import { 
  ShieldCheck, 
  Bell, 
  Send, 
  Smartphone, 
  Monitor, 
  Lock, 
  Headphones, 
  User, 
  ChevronDown,
  Sparkles,
  ArrowRightLeft,
  History,
  Users,
  TrendingUp
} from "lucide-react";
import { DeviceView, ActiveTab, NotificationItem } from "../types";

interface HeaderProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  deviceView: DeviceView;
  setDeviceView: (view: DeviceView) => void;
  notifications: NotificationItem[];
  setIsNotifOpen: (open: boolean) => void;
  isNotifOpen: boolean;
  onOpenSendModal: () => void;
  isBiometricActive: boolean;
  onToggleBiometrics: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  deviceView,
  setDeviceView,
  notifications,
  setIsNotifOpen,
  isNotifOpen,
  onOpenSendModal,
  isBiometricActive,
  onToggleBiometrics
}) => {
  const unreadCount = notifications.filter(n => !n.read).length;
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-zinc-200 text-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo & Brand */}
          <div className="flex items-center space-x-3">
            <button 
              onClick={() => setActiveTab("dashboard")}
              className="flex items-center space-x-3 focus:outline-none group text-left"
              id="header-logo-btn"
            >
              <div className="w-10 h-10 bg-black rounded-full flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform shadow-sm">
                <div className="w-4 h-4 bg-white rounded-sm rotate-45" />
              </div>
              <div>
                <div className="flex items-center space-x-2">
                  <span className="text-2xl font-black tracking-tighter uppercase text-zinc-900">Fafa Pay</span>
                  <span className="px-2 py-0.5 text-[10px] font-black uppercase tracking-widest bg-zinc-100 text-zinc-600 border border-zinc-200 rounded-full">
                    Global
                  </span>
                </div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 hidden sm:block">Cross-Border Remittances</p>
              </div>
            </button>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-1">
            <button
              onClick={() => setActiveTab("dashboard")}
              className={`px-3.5 py-2 rounded-xl text-xs font-black uppercase tracking-wider transition-all flex items-center space-x-2 ${
                activeTab === "dashboard"
                  ? "bg-black text-white shadow-sm"
                  : "text-zinc-600 hover:text-zinc-900 hover:bg-zinc-100"
              }`}
              id="nav-dashboard-btn"
            >
              <Monitor className="w-4 h-4" />
              <span>Dashboard</span>
            </button>

            <button
              onClick={() => setActiveTab("send")}
              className={`px-3.5 py-2 rounded-xl text-xs font-black uppercase tracking-wider transition-all flex items-center space-x-2 ${
                activeTab === "send"
                  ? "bg-black text-white shadow-sm"
                  : "text-zinc-600 hover:text-zinc-900 hover:bg-zinc-100"
              }`}
              id="nav-send-btn"
            >
              <Send className="w-4 h-4" />
              <span>Send</span>
            </button>

            <button
              onClick={() => setActiveTab("converter")}
              className={`px-3.5 py-2 rounded-xl text-xs font-black uppercase tracking-wider transition-all flex items-center space-x-2 ${
                activeTab === "converter"
                  ? "bg-black text-white shadow-sm"
                  : "text-zinc-600 hover:text-zinc-900 hover:bg-zinc-100"
              }`}
              id="nav-rates-btn"
            >
              <TrendingUp className="w-4 h-4" />
              <span>Rates</span>
            </button>

            <button
              onClick={() => setActiveTab("history")}
              className={`px-3.5 py-2 rounded-xl text-xs font-black uppercase tracking-wider transition-all flex items-center space-x-2 ${
                activeTab === "history"
                  ? "bg-black text-white shadow-sm"
                  : "text-zinc-600 hover:text-zinc-900 hover:bg-zinc-100"
              }`}
              id="nav-history-btn"
            >
              <History className="w-4 h-4" />
              <span>History</span>
            </button>

            <button
              onClick={() => setActiveTab("beneficiaries")}
              className={`px-3.5 py-2 rounded-xl text-xs font-black uppercase tracking-wider transition-all flex items-center space-x-2 ${
                activeTab === "beneficiaries"
                  ? "bg-black text-white shadow-sm"
                  : "text-zinc-600 hover:text-zinc-900 hover:bg-zinc-100"
              }`}
              id="nav-beneficiaries-btn"
            >
              <Users className="w-4 h-4" />
              <span>Recipients</span>
            </button>

            <button
              onClick={() => setActiveTab("security")}
              className={`px-3.5 py-2 rounded-xl text-xs font-black uppercase tracking-wider transition-all flex items-center space-x-2 ${
                activeTab === "security"
                  ? "bg-black text-white shadow-sm"
                  : "text-zinc-600 hover:text-zinc-900 hover:bg-zinc-100"
              }`}
              id="nav-security-btn"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>Vault</span>
            </button>

            <button
              onClick={() => setActiveTab("support")}
              className={`px-3.5 py-2 rounded-xl text-xs font-black uppercase tracking-wider transition-all flex items-center space-x-2 ${
                activeTab === "support"
                  ? "bg-black text-white shadow-sm"
                  : "text-zinc-600 hover:text-zinc-900 hover:bg-zinc-100"
              }`}
              id="nav-support-btn"
            >
              <Headphones className="w-4 h-4" />
              <span>24/7 Support</span>
            </button>
          </nav>

          {/* Right Utilities: Device View Toggle, Biometrics Indicator, Notifications, Send Button */}
          <div className="flex items-center space-x-2.5">
            
            {/* Device View Frame Switcher */}
            <div className="hidden md:flex items-center bg-zinc-100 p-1 rounded-2xl border border-zinc-200 text-xs font-bold text-zinc-500">
              <button
                onClick={() => setDeviceView("desktop")}
                title="Desktop Web Layout"
                className={`px-3 py-1 rounded-xl flex items-center space-x-1 uppercase text-[10px] font-black transition-all ${
                  deviceView === "desktop"
                    ? "bg-black text-white shadow-sm"
                    : "hover:text-zinc-900"
                }`}
                id="device-desktop-toggle"
              >
                <Monitor className="w-3.5 h-3.5" />
                <span>Web</span>
              </button>
              <button
                onClick={() => setDeviceView("ios")}
                title="iOS iPhone Frame Mockup"
                className={`px-3 py-1 rounded-xl flex items-center space-x-1 uppercase text-[10px] font-black transition-all ${
                  deviceView === "ios"
                    ? "bg-black text-white shadow-sm"
                    : "hover:text-zinc-900"
                }`}
                id="device-ios-toggle"
              >
                <Smartphone className="w-3.5 h-3.5" />
                <span>iOS</span>
              </button>
              <button
                onClick={() => setDeviceView("android")}
                title="Android Pixel Frame Mockup"
                className={`px-3 py-1 rounded-xl flex items-center space-x-1 uppercase text-[10px] font-black transition-all ${
                  deviceView === "android"
                    ? "bg-black text-white shadow-sm"
                    : "hover:text-zinc-900"
                }`}
                id="device-android-toggle"
              >
                <Smartphone className="w-3.5 h-3.5 text-emerald-500" />
                <span>Android</span>
              </button>
            </div>

            {/* Biometric Status Pill */}
            <button
              onClick={onToggleBiometrics}
              title={isBiometricActive ? "Biometric Active" : "Click to enable Face ID"}
              className="hidden sm:flex items-center gap-2 px-3.5 py-2 bg-zinc-100 rounded-full border border-zinc-200 hover:bg-zinc-200 transition-colors"
              id="biometric-status-toggle"
            >
              <div className={`w-2 h-2 rounded-full ${isBiometricActive ? 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]' : 'bg-amber-500'}`} />
              <span className="text-xs font-black uppercase tracking-wider text-zinc-600">
                {isBiometricActive ? "Biometric Active" : "Passkey Off"}
              </span>
            </button>

            {/* Notifications Bell */}
            <button
              onClick={() => setIsNotifOpen(!isNotifOpen)}
              className="relative p-2.5 rounded-2xl text-zinc-700 hover:text-black hover:bg-zinc-100 border border-zinc-200 transition-colors"
              title="Push Notifications"
              id="notification-bell-btn"
            >
              <Bell className="w-5 h-5" />
              {unreadCount > 0 && (
                <span className="absolute top-2 right-2 w-2.5 h-2.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
              )}
            </button>

            {/* Primary Action Button: Send Money */}
            <button
              onClick={onOpenSendModal}
              className="px-5 py-2.5 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white font-black text-xs uppercase tracking-wider shadow-sm flex items-center space-x-2 transition-all active:scale-95"
              id="header-primary-send-btn"
            >
              <Send className="w-4 h-4" />
              <span className="hidden sm:inline">SEND MONEY</span>
            </button>

            {/* User Profile Avatar / Menu */}
            <div className="relative">
              <button
                onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)}
                className="flex items-center space-x-1.5 p-1 rounded-2xl hover:bg-zinc-100 transition-colors border border-zinc-200 bg-zinc-50"
                id="user-profile-menu-btn"
              >
                <div className="w-9 h-9 rounded-xl bg-black text-white flex items-center justify-center font-black text-xs uppercase">
                  FT
                </div>
                <ChevronDown className="w-3.5 h-3.5 text-zinc-500 hidden sm:block pr-1" />
              </button>

              {isProfileMenuOpen && (
                <div className="absolute right-0 mt-2 w-64 bg-white border border-zinc-200 rounded-3xl shadow-2xl py-3 z-50 text-xs text-zinc-800 space-y-1">
                  <div className="px-4 py-2.5 border-b border-zinc-100">
                    <p className="font-black text-zinc-900 text-sm uppercase tracking-tight">Fafa Touray</p>
                    <p className="text-zinc-500 font-bold truncate">fafatouray1@gmail.com</p>
                    <p className="text-[10px] text-emerald-600 font-black uppercase tracking-wider mt-1">ID: FP-ACC-90412 (VERIFIED)</p>
                  </div>

                  <button
                    onClick={() => { setActiveTab("security"); setIsProfileMenuOpen(false); }}
                    className="w-full text-left px-4 py-2.5 hover:bg-zinc-100 flex items-center space-x-2 font-bold text-zinc-700 uppercase tracking-wide text-[11px]"
                  >
                    <ShieldCheck className="w-4 h-4 text-emerald-500" />
                    <span>Security Vault</span>
                  </button>

                  <button
                    onClick={() => { setActiveTab("converter"); setIsProfileMenuOpen(false); }}
                    className="w-full text-left px-4 py-2.5 hover:bg-zinc-100 flex items-center space-x-2 font-bold text-zinc-700 uppercase tracking-wide text-[11px]"
                  >
                    <ArrowRightLeft className="w-4 h-4 text-zinc-900" />
                    <span>FX Rate Lock</span>
                  </button>

                  <button
                    onClick={() => { setActiveTab("support"); setIsProfileMenuOpen(false); }}
                    className="w-full text-left px-4 py-2.5 hover:bg-zinc-100 flex items-center space-x-2 font-bold text-zinc-700 uppercase tracking-wide text-[11px]"
                  >
                    <Headphones className="w-4 h-4 text-zinc-900" />
                    <span>24/7 AI Agent</span>
                  </button>

                  <div className="border-t border-zinc-100 mt-2 pt-2 px-4 text-[10px] font-black uppercase tracking-widest text-zinc-400">
                    Version 2.4.0 • E2E Encrypted
                  </div>
                </div>
              )}
            </div>

          </div>

        </div>
      </div>
    </header>
  );
};
