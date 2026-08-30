import React, { useState } from "react";
import { 
  TrendingUp, 
  ArrowRightLeft, 
  Bell, 
  Check, 
  Percent, 
  ShieldCheck, 
  Zap, 
  Plus, 
  Clock, 
  ChevronRight,
  Info
} from "lucide-react";
import { CurrencyRate, RateAlert } from "../types";

interface CurrencyConverterProps {
  currencies: CurrencyRate[];
  rateAlerts: RateAlert[];
  onAddRateAlert: (alert: RateAlert) => void;
  onOpenSendModal: () => void;
}

export const CurrencyConverter: React.FC<CurrencyConverterProps> = ({
  currencies,
  rateAlerts,
  onAddRateAlert,
  onOpenSendModal
}) => {
  const [fromCode, setFromCode] = useState("USD");
  const [toCode, setToCode] = useState("GMD");
  const [amount, setAmount] = useState<number>(1000);

  // Rate alert form
  const [targetRate, setTargetRate] = useState<number>(70.0);
  const [alertSuccess, setAlertSuccess] = useState(false);

  const fromCurr = currencies.find(c => c.code === fromCode) || currencies[0];
  const toCurr = currencies.find(c => c.code === toCode) || currencies[3];

  // Convert via USD base
  const rateUSDToFrom = fromCurr.rateToUSD;
  const rateUSDToTo = toCurr.rateToUSD;
  const crossRate = rateUSDToTo / rateUSDToFrom;

  const convertedAmount = amount * crossRate;

  const handleSwap = () => {
    const temp = fromCode;
    setFromCode(toCode);
    setToCode(temp);
  };

  const handleCreateAlert = (e: React.FormEvent) => {
    e.preventDefault();
    const newAlert: RateAlert = {
      id: `ra-${Date.now()}`,
      fromCurrency: fromCode,
      toCurrency: toCode,
      targetRate: targetRate,
      currentRate: crossRate,
      isTriggered: false,
      createdAt: new Date().toISOString()
    };
    onAddRateAlert(newAlert);
    setAlertSuccess(true);
    setTimeout(() => setAlertSuccess(false), 3000);
  };

  return (
    <div className="space-y-8 pb-12">
      
      {/* Page Title */}
      <div className="bg-white border border-zinc-200 rounded-3xl p-8 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2">
              <TrendingUp className="w-5 h-5 text-emerald-500" />
              <h1 className="text-2xl font-black uppercase tracking-tight text-zinc-900">Real-Time FX Exchange Center</h1>
            </div>
            <p className="text-xs font-bold uppercase tracking-wider text-zinc-400 mt-1">
              Live mid-market rates updated every 60 seconds with guaranteed zero hidden markup.
            </p>
          </div>

          <span className="px-4 py-2 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-full text-xs font-black uppercase tracking-wider">
            Zero Hidden FX Markup
          </span>
        </div>
      </div>

      {/* Main Grid: Converter + Rate Alert */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Converter Card (7 Cols) */}
        <div className="lg:col-span-7 bg-white border border-zinc-200 rounded-3xl p-8 shadow-sm space-y-6">
          <h2 className="text-lg font-black uppercase tracking-tight text-zinc-900 flex items-center space-x-2">
            <ArrowRightLeft className="w-5 h-5 text-emerald-500" />
            <span>Currency Pair Calculator</span>
          </h2>

          <div className="space-y-4">
            
            {/* From Input */}
            <div className="bg-zinc-50 border border-zinc-200 rounded-2xl p-5">
              <div className="flex items-center justify-between text-xs font-black uppercase tracking-wider text-zinc-400 mb-2">
                <span>You Convert</span>
                <span>Source Currency</span>
              </div>
              <div className="flex items-center justify-between">
                <select
                  value={fromCode}
                  onChange={(e) => setFromCode(e.target.value)}
                  className="bg-zinc-100 border border-zinc-200 text-zinc-900 font-black text-xs uppercase rounded-xl px-3 py-2.5 focus:outline-none"
                  id="converter-from-select"
                >
                  {currencies.map(c => (
                    <option key={c.code} value={c.code}>
                      {c.flag} {c.code} - {c.name}
                    </option>
                  ))}
                </select>

                <input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(Math.max(1, parseFloat(e.target.value) || 0))}
                  className="w-40 bg-transparent text-right font-black text-2xl text-zinc-900 focus:outline-none"
                  min="1"
                  id="converter-amount-input"
                />
              </div>
            </div>

            {/* Swap Button */}
            <div className="flex justify-center -my-3 relative z-10">
              <button
                onClick={handleSwap}
                className="p-3 bg-black hover:bg-zinc-800 text-white rounded-2xl shadow-md transition-all active:scale-95"
                title="Swap Pair"
                id="converter-swap-btn"
              >
                <ArrowRightLeft className="w-4 h-4" />
              </button>
            </div>

            {/* To Input */}
            <div className="bg-zinc-50 border border-emerald-300 rounded-2xl p-5">
              <div className="flex items-center justify-between text-xs font-black uppercase tracking-wider text-zinc-400 mb-2">
                <span>You Receive (Estimated)</span>
                <span>Target Currency</span>
              </div>
              <div className="flex items-center justify-between">
                <select
                  value={toCode}
                  onChange={(e) => setToCode(e.target.value)}
                  className="bg-zinc-100 border border-zinc-200 text-zinc-900 font-black text-xs uppercase rounded-xl px-3 py-2.5 focus:outline-none"
                  id="converter-to-select"
                >
                  {currencies.map(c => (
                    <option key={c.code} value={c.code}>
                      {c.flag} {c.code} - {c.name}
                    </option>
                  ))}
                </select>

                <div className="text-2xl font-black text-emerald-600">
                  {convertedAmount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </div>
              </div>
            </div>

            {/* Live Exchange Rate Info */}
            <div className="p-4 bg-zinc-50 border border-zinc-200 rounded-2xl text-xs font-black uppercase tracking-wider text-zinc-600 space-y-1.5">
              <div className="flex justify-between">
                <span>Indicative Rate:</span>
                <span className="font-black text-zinc-900">
                  1 {fromCode} = {crossRate.toFixed(4)} {toCode}
                </span>
              </div>
              <div className="flex justify-between">
                <span>24h Volatility:</span>
                <span className={toCurr.change24h >= 0 ? 'text-emerald-600 font-black' : 'text-rose-600 font-black'}>
                  {toCurr.change24h >= 0 ? '+' : ''}{toCurr.change24h}%
                </span>
              </div>
            </div>

            <button
              onClick={onOpenSendModal}
              className="w-full py-4 rounded-2xl bg-black hover:bg-zinc-800 text-white font-black text-xs uppercase tracking-widest shadow-md flex items-center justify-center space-x-2"
              id="converter-send-now-btn"
            >
              <span>Send {amount} {fromCode} Now</span>
            </button>

          </div>
        </div>

        {/* Rate Alert Setter Card (5 Cols) */}
        <div className="lg:col-span-5 bg-white border border-zinc-200 rounded-3xl p-8 shadow-sm space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-black uppercase tracking-tight text-zinc-900 flex items-center space-x-2">
              <Bell className="w-5 h-5 text-emerald-500" />
              <span>Target Rate Alert</span>
            </h2>
          </div>

          <p className="text-xs font-bold uppercase tracking-wider text-zinc-400">
            Push notification when {fromCode}/{toCode} reaches target rate.
          </p>

          <form onSubmit={handleCreateAlert} className="space-y-4">
            <div>
              <label className="block text-xs font-black uppercase tracking-wider text-zinc-700 mb-2">
                Target Rate (Current: {crossRate.toFixed(2)})
              </label>
              <input
                type="number"
                step="0.01"
                value={targetRate}
                onChange={(e) => setTargetRate(parseFloat(e.target.value) || 0)}
                className="w-full bg-zinc-50 border border-zinc-200 rounded-2xl p-4 text-xs font-black text-zinc-900 focus:outline-none focus:border-black"
                id="target-rate-input"
              />
            </div>

            <button
              type="submit"
              className="w-full py-4 rounded-2xl bg-zinc-100 hover:bg-zinc-200 text-zinc-900 font-black text-xs uppercase tracking-widest border border-zinc-200 flex items-center justify-center space-x-2"
              id="create-rate-alert-btn"
            >
              <Plus className="w-4 h-4" />
              <span>Set Push Notification</span>
            </button>

            {alertSuccess && (
              <p className="text-xs text-emerald-600 text-center font-black uppercase tracking-wider animate-fade-in">
                ✓ Rate alert saved!
              </p>
            )}
          </form>

          {/* Active Rate Alerts List */}
          <div className="pt-4 border-t border-zinc-200 space-y-3">
            <p className="text-xs font-black uppercase tracking-widest text-zinc-400">Active Rate Alerts ({rateAlerts.length})</p>
            {rateAlerts.map(alert => (
              <div key={alert.id} className="p-4 bg-zinc-50 rounded-2xl border border-zinc-200 text-xs flex justify-between items-center">
                <div>
                  <p className="font-black uppercase text-zinc-900">{alert.fromCurrency} / {alert.toCurrency}</p>
                  <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider">Target: {alert.targetRate.toFixed(2)}</p>
                </div>
                <span className="px-3 py-1 text-[10px] bg-emerald-100 text-emerald-800 rounded-full font-black uppercase tracking-wider">
                  Active
                </span>
              </div>
            ))}
          </div>

        </div>

      </div>

      {/* All Currencies Table */}
      <div className="bg-white border border-zinc-200 rounded-3xl p-8 shadow-sm space-y-6">
        <h3 className="text-lg font-black uppercase tracking-tight text-zinc-900">Supported World Currencies & Rates</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {currencies.map(c => (
            <div key={c.code} className="p-4 bg-zinc-50 border border-zinc-200 rounded-2xl flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <span className="text-3xl">{c.flag}</span>
                <div>
                  <p className="text-xs font-black uppercase text-zinc-900">{c.code}</p>
                  <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider truncate max-w-[90px]">{c.name}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-xs font-black text-zinc-900">
                  {c.symbol}{c.rateToUSD.toLocaleString()}
                </p>
                <span className={`text-[10px] font-black uppercase ${c.change24h >= 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
                  {c.change24h >= 0 ? '+' : ''}{c.change24h}%
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
