import React, { useState } from "react";
import { 
  Send, 
  ArrowUpRight, 
  ArrowDownLeft, 
  Eye, 
  EyeOff, 
  Plus, 
  ShieldCheck, 
  Clock, 
  TrendingUp, 
  CheckCircle2, 
  Users, 
  Zap, 
  Globe2, 
  RefreshCw,
  Lock,
  ChevronRight,
  Info,
  DollarSign
} from "lucide-react";
import { WalletBalance, Transaction, Beneficiary, CurrencyRate } from "../types";

interface DashboardProps {
  wallets: WalletBalance[];
  transactions: Transaction[];
  beneficiaries: Beneficiary[];
  currencies: CurrencyRate[];
  onOpenSendModal: (prefilledBeneficiary?: Beneficiary) => void;
  onViewTransaction: (tx: Transaction) => void;
  onNavigateTab: (tab: any) => void;
  isBiometricActive: boolean;
}

export const Dashboard: React.FC<DashboardProps> = ({
  wallets,
  transactions,
  beneficiaries,
  currencies,
  onOpenSendModal,
  onViewTransaction,
  onNavigateTab,
  isBiometricActive
}) => {
  const [showBalances, setShowBalances] = useState(true);
  const [activeWalletCode, setActiveWalletCode] = useState("USD");
  
  // Quick Send Calculator local state
  const [quickSendAmount, setQuickSendAmount] = useState<number>(250);
  const [quickTargetCurrency, setQuickTargetCurrency] = useState("GMD");
  
  const currentWallet = wallets.find(w => w.code === activeWalletCode) || wallets[0];
  const targetCurrencyObj = currencies.find(c => c.code === quickTargetCurrency) || currencies[3];

  // Calculated receive amount
  const calculatedReceive = (quickSendAmount * (targetCurrencyObj?.rateToUSD || 68.5)).toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });

  const featuredCurrencies = currencies.filter(c => ["GMD", "NGN", "KES", "GHS", "EUR", "GBP", "INR"].includes(c.code));

  return (
    <div className="space-y-8 pb-12">
      
      {/* Top Security & Encryption Status Banner */}
      <div className="bg-white border border-zinc-200 rounded-3xl p-6 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-start space-x-3.5">
          <div className="w-10 h-10 bg-black rounded-2xl text-white flex items-center justify-center font-black shrink-0">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h2 className="text-base font-black uppercase tracking-tight text-zinc-900">End-to-End Encrypted Transfers</h2>
              <span className="px-2.5 py-0.5 text-[10px] font-black uppercase tracking-wider bg-emerald-100 text-emerald-800 rounded-full">
                AES-256 ACTIVE
              </span>
            </div>
            <p className="text-xs font-bold text-zinc-500 mt-0.5 uppercase tracking-wide">
              Bank-Grade Encryption • Real-Time Biometric Verification • Zero Hidden FX Markup
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-3 shrink-0">
          <button
            onClick={() => onNavigateTab("security")}
            className="px-4 py-2 rounded-xl border-2 border-black text-black hover:bg-black hover:text-white text-xs font-black uppercase tracking-wider transition-all flex items-center space-x-1.5"
            id="security-overview-btn"
          >
            <Lock className="w-3.5 h-3.5" />
            <span>Vault</span>
          </button>
          <button
            onClick={() => onNavigateTab("support")}
            className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-black uppercase tracking-wider transition-colors flex items-center space-x-1.5"
            id="support-ai-btn"
          >
            <Zap className="w-3.5 h-3.5" />
            <span>24/7 AI Support</span>
          </button>
        </div>
      </div>

      {/* Main Hero Section: Available Balance + Actions */}
      <div className="bg-white border border-zinc-200 rounded-3xl p-8 md:p-10 shadow-sm space-y-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          
          <div className="flex flex-col gap-2">
            <div className="flex items-center space-x-3">
              <span className="text-xs font-black uppercase tracking-widest text-zinc-400">Available Balance</span>
              <button
                onClick={() => setShowBalances(!showBalances)}
                className="p-1.5 text-zinc-400 hover:text-zinc-900 bg-zinc-100 rounded-lg transition-colors"
                title={showBalances ? "Hide Balances" : "Show Balances"}
                id="toggle-balance-visibility-btn"
              >
                {showBalances ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
              </button>
            </div>

            {/* Giant Bold Metric */}
            <h1 className="text-[72px] sm:text-[96px] lg:text-[110px] leading-[0.85] font-black tracking-tighter text-zinc-900">
              {showBalances 
                ? (
                  <>
                    {currentWallet.symbol}{currentWallet.amount.toLocaleString(undefined, { minimumFractionDigits: 2 }).split('.')[0]}.
                    <span className="opacity-30">{currentWallet.amount.toFixed(2).split('.')[1]}</span>
                  </>
                )
                : "•••••••••"}
            </h1>

            {/* Wallet Selection Chips */}
            <div className="flex flex-wrap gap-2 mt-2">
              {wallets.map(w => (
                <button
                  key={w.code}
                  onClick={() => setActiveWalletCode(w.code)}
                  className={`px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-wider transition-all flex items-center space-x-1.5 ${
                    activeWalletCode === w.code
                      ? "bg-black text-white shadow-sm"
                      : "border border-zinc-200 text-zinc-400 hover:text-zinc-900 hover:border-zinc-400"
                  }`}
                >
                  <span>{w.flag}</span>
                  <span>{w.code}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap sm:flex-nowrap gap-4 shrink-0">
            <button
              onClick={() => onOpenSendModal()}
              className="h-16 px-8 bg-emerald-500 hover:bg-emerald-600 text-white rounded-2xl font-black text-lg uppercase tracking-wider transition-colors shadow-sm flex items-center justify-center space-x-2"
              id="dashboard-send-money-btn"
            >
              <Send className="w-5 h-5" />
              <span>SEND</span>
            </button>

            <button
              onClick={() => onNavigateTab("converter")}
              className="h-16 px-8 border-4 border-black text-black rounded-2xl font-black text-lg uppercase tracking-wider hover:bg-black hover:text-white transition-colors flex items-center justify-center space-x-2"
              id="dashboard-convert-btn"
            >
              <RefreshCw className="w-5 h-5" />
              <span>CONVERT</span>
            </button>
          </div>

        </div>
      </div>

      {/* Mid Section: Quick Send Beneficiaries + Real-Time FX Calculator */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Quick Beneficiaries (7 Cols) */}
        <div className="lg:col-span-7 bg-white border border-zinc-200 rounded-3xl p-8 shadow-sm space-y-6">
          <div className="flex items-center justify-between border-b border-zinc-100 pb-4">
            <h3 className="text-sm font-black uppercase tracking-widest text-zinc-900 flex items-center space-x-2">
              <Users className="w-4 h-4 text-emerald-500" />
              <span>Quick Send Recipients</span>
            </h3>
            <button
              onClick={() => onNavigateTab("beneficiaries")}
              className="text-xs font-black uppercase tracking-wider text-zinc-400 hover:text-zinc-900 flex items-center space-x-1"
              id="view-all-contacts-btn"
            >
              <span>See All</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {beneficiaries.slice(0, 4).map(ben => (
              <button
                key={ben.id}
                onClick={() => onOpenSendModal(ben)}
                className="p-4 bg-zinc-50 hover:bg-zinc-100 border border-zinc-200/80 rounded-2xl text-left transition-all hover:scale-[1.02] group"
                id={`quick-send-ben-${ben.id}`}
              >
                <div className="flex items-center justify-between mb-3">
                  <img 
                    src={ben.avatarUrl} 
                    alt={ben.name} 
                    className="w-10 h-10 rounded-xl object-cover border border-zinc-200" 
                  />
                  <span className="text-lg">{ben.flag}</span>
                </div>
                <p className="text-xs font-black uppercase text-zinc-900 truncate group-hover:text-emerald-600">{ben.name}</p>
                <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider truncate">{ben.preferredCurrency} • {ben.providerName}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Real-Time Send Calculator (5 Cols) */}
        <div className="lg:col-span-5 bg-white border border-zinc-200 rounded-3xl p-8 shadow-sm space-y-5">
          <div className="flex items-center justify-between border-b border-zinc-100 pb-3">
            <h3 className="text-sm font-black uppercase tracking-widest text-zinc-900">
              FX Rate Calculator
            </h3>
            <span className="px-2.5 py-0.5 text-[10px] font-black uppercase tracking-wider text-emerald-600 bg-emerald-50 rounded-full border border-emerald-200">
              LIVE UPDATED
            </span>
          </div>

          <div className="space-y-4">
            {/* You Send Input */}
            <div className="p-4 bg-zinc-50 rounded-2xl border border-zinc-200">
              <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest text-zinc-400 mb-1">
                <span>You Send</span>
                <span>USD</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="font-black text-lg text-zinc-900">🇺🇸 USD</span>
                <input
                  type="number"
                  value={quickSendAmount}
                  onChange={(e) => setQuickSendAmount(Math.max(1, parseFloat(e.target.value) || 0))}
                  className="w-32 bg-transparent text-right text-2xl font-black text-zinc-900 focus:outline-none"
                  min="1"
                  id="quick-send-amount-input"
                />
              </div>
            </div>

            {/* Recipient Gets */}
            <div className="p-4 bg-zinc-50 rounded-2xl border border-zinc-200">
              <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest text-zinc-400 mb-1">
                <span>Recipient Receives</span>
                <select
                  value={quickTargetCurrency}
                  onChange={(e) => setQuickTargetCurrency(e.target.value)}
                  className="bg-white border border-zinc-200 text-zinc-900 font-black text-xs rounded-lg px-2 py-0.5 focus:outline-none uppercase"
                  id="quick-target-currency-select"
                >
                  {currencies.map(c => (
                    <option key={c.code} value={c.code}>
                      {c.flag} {c.code}
                    </option>
                  ))}
                </select>
              </div>
              <div className="flex items-center justify-between">
                <span className="font-black text-lg text-zinc-900">{targetCurrencyObj?.flag} {quickTargetCurrency}</span>
                <span className="text-2xl font-black text-emerald-600">
                  {calculatedReceive}
                </span>
              </div>
            </div>

            <button
              onClick={() => onOpenSendModal()}
              className="w-full py-4 rounded-2xl bg-black hover:bg-zinc-800 text-white font-black text-sm uppercase tracking-wider transition-colors shadow-sm flex items-center justify-center space-x-2"
              id="quick-calculator-continue-btn"
            >
              <span>Transfer Now</span>
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>

      {/* Popular Cross-Border FX Rates Grid */}
      <div className="bg-white border border-zinc-200 rounded-3xl p-8 shadow-sm space-y-6">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-black uppercase tracking-widest text-zinc-900">
            Real-Time FX Exchange Rates
          </h3>
          <button
            onClick={() => onNavigateTab("converter")}
            className="text-xs font-black uppercase tracking-wider text-zinc-400 hover:text-zinc-900 flex items-center space-x-1"
            id="view-all-rates-ticker-btn"
          >
            <span>All Currencies</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-4">
          {featuredCurrencies.map(c => (
            <div key={c.code} className="p-4 bg-zinc-50 rounded-2xl border border-zinc-100 space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-zinc-900 uppercase">{c.flag} USD/{c.code}</span>
                <span className={`text-[10px] font-black ${c.change24h >= 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
                  {c.change24h >= 0 ? '+' : ''}{c.change24h}%
                </span>
              </div>
              <p className="text-xl font-black text-zinc-900">{c.symbol}{c.rateToUSD.toLocaleString()}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Activity List */}
      <div className="bg-white border border-zinc-200 rounded-3xl p-8 shadow-sm space-y-6">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-black uppercase tracking-widest text-zinc-900">
            Recent Activity
          </h3>
          <button
            onClick={() => onNavigateTab("history")}
            className="text-xs font-black uppercase tracking-wider text-zinc-400 hover:text-zinc-900"
            id="view-all-transactions-btn"
          >
            See All
          </button>
        </div>

        <div className="space-y-4">
          {transactions.slice(0, 4).map(tx => (
            <div 
              key={tx.id}
              onClick={() => onViewTransaction(tx)}
              className="flex items-center justify-between p-4 bg-zinc-50 hover:bg-zinc-100/80 rounded-2xl border border-zinc-100 cursor-pointer transition-colors"
              id={`transaction-row-${tx.id}`}
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-black text-white rounded-xl flex items-center justify-center font-black text-xl shrink-0">
                  {tx.recipientFlag}
                </div>
                <div>
                  <p className="font-black text-sm uppercase text-zinc-900">{tx.recipientName}</p>
                  <p className="text-xs text-zinc-400 font-bold uppercase">{tx.deliveryMethod.replace('_', ' ')} • {tx.status}</p>
                </div>
              </div>

              <div className="text-right">
                <span className="font-black text-base text-zinc-900">-${tx.sendAmount.toFixed(2)} USD</span>
                <p className="text-xs font-black text-emerald-600 uppercase">+{tx.receiveAmount.toLocaleString()} {tx.receiveCurrency}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
