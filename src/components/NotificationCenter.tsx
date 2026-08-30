import React from "react";
import { X, Bell, CheckCheck, ShieldCheck, TrendingUp, Send, Info } from "lucide-react";
import { NotificationItem } from "../types";

interface NotificationCenterProps {
  isOpen: boolean;
  onClose: () => void;
  notifications: NotificationItem[];
  onMarkAllRead: () => void;
}

export const NotificationCenter: React.FC<NotificationCenterProps> = ({
  isOpen,
  onClose,
  notifications,
  onMarkAllRead
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-y-0 right-0 z-50 w-full max-w-sm bg-white border-l border-zinc-200 shadow-2xl p-8 text-zinc-900 flex flex-col justify-between">
      
      <div>
        <div className="flex items-center justify-between pb-4 border-b border-zinc-200 mb-4">
          <div className="flex items-center space-x-2">
            <Bell className="w-5 h-5 text-emerald-500" />
            <h2 className="text-lg font-black uppercase tracking-tight text-zinc-900">Notifications</h2>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-zinc-400 hover:text-zinc-900 bg-zinc-100 rounded-2xl"
            id="close-notifications-btn"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex justify-end mb-4">
          <button
            onClick={onMarkAllRead}
            className="text-xs text-zinc-900 font-black uppercase tracking-wider flex items-center space-x-1 hover:underline"
            id="mark-all-read-btn"
          >
            <CheckCheck className="w-4 h-4 text-emerald-600" />
            <span>Mark all read</span>
          </button>
        </div>

        <div className="space-y-3 overflow-y-auto max-h-[calc(100vh-200px)] pr-1 scrollbar-none">
          {notifications.map(notif => (
            <div
              key={notif.id}
              className={`p-4 rounded-2xl border text-xs font-bold transition-colors ${
                notif.read
                  ? "bg-white border-zinc-200 text-zinc-400"
                  : "bg-zinc-50 border-zinc-900 text-zinc-900 shadow-sm"
              }`}
            >
              <div className="flex items-center justify-between mb-1.5">
                <span className="font-black uppercase text-zinc-900 flex items-center space-x-1.5">
                  {notif.type === "transfer" && <Send className="w-3.5 h-3.5 text-emerald-600" />}
                  {notif.type === "security" && <ShieldCheck className="w-3.5 h-3.5 text-zinc-900" />}
                  {notif.type === "rate_alert" && <TrendingUp className="w-3.5 h-3.5 text-amber-600" />}
                  {notif.type === "system" && <Info className="w-3.5 h-3.5 text-zinc-500" />}
                  <span>{notif.title}</span>
                </span>
                <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider">{notif.timestamp}</span>
              </div>
              <p className="text-[11px] font-bold text-zinc-600 uppercase tracking-wider leading-snug">{notif.message}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="pt-4 border-t border-zinc-200 text-center">
        <p className="text-[10px] font-black uppercase tracking-widest text-zinc-400">Push Notification Hub</p>
      </div>

    </div>
  );
};
