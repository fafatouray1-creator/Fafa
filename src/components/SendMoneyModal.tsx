import React, { useState, useEffect } from "react";
import { 
  X, 
  Send, 
  ShieldCheck, 
  Lock, 
  CheckCircle2, 
  Zap, 
  CreditCard, 
  Wallet, 
  Building2, 
  Smartphone, 
  DollarSign, 
  ArrowRight, 
  Copy, 
  Download, 
  Sparkles, 
  Clock, 
  AlertCircle,
  ScanFace,
  UserPlus
} from "lucide-react";
import { CurrencyRate, Beneficiary, Transaction, WalletBalance } from "../types";

interface SendMoneyModalProps {
  isOpen: boolean;
  onClose: () => void;
  currencies: CurrencyRate[];
  beneficiaries: Beneficiary[];
  wallets: WalletBalance[];
  prefilledBeneficiary?: Beneficiary | null;
  onCompleteTransfer: (newTx: Transaction) => void;
  isBiometricActive: boolean;
}

export const SendMoneyModal: React.FC<SendMoneyModalProps> = ({
  isOpen,
  onClose,
  currencies,
  beneficiaries,
  wallets,
  prefilledBeneficiary,
  onCompleteTransfer,
  isBiometricActive
}) => {
  const [step, setStep] = useState<1 | 2 | 3 | 4 | 5>(1);

  // Step 1: Amount & Currency
  const [sendAmount, setSendAmount] = useState<number>(300);
  const [sendCurrency, setSendCurrency] = useState("USD");
  const [receiveCurrency, setReceiveCurrency] = useState("GMD");
  const [deliverySpeed, setDeliverySpeed] = useState<"express" | "standard">("express");

  // Step 2: Recipient
  const [selectedBeneficiary, setSelectedBeneficiary] = useState<Beneficiary | null>(null);
  const [recipientName, setRecipientName] = useState("");
  const [recipientPhone, setRecipientPhone] = useState("");
  const [deliveryMethod, setDeliveryMethod] = useState<"bank_deposit" | "mobile_wallet" | "cash_pickup">("mobile_wallet");
  const [accountDetails, setAccountDetails] = useState("");
  const [providerName, setProviderName] = useState("");
  const [transferNote, setTransferNote] = useState("Family Support");

  // Step 3: Payment Method
  const [paymentMethod, setPaymentMethod] = useState<"fafa_wallet" | "debit_card" | "bank_ach">("fafa_wallet");

  // Step 4: Biometric Scan Simulation
  const [isScanningBiometrics, setIsScanningBiometrics] = useState(false);
  const [biometricSuccess, setBiometricSuccess] = useState(false);

  // Step 5: Completed Transaction
  const [createdTx, setCreatedTx] = useState<Transaction | null>(null);

  // Timer for Rate Lock
  const [rateLockTime, setRateLockTime] = useState(900); // 15 mins

  useEffect(() => {
    if (prefilledBeneficiary) {
      setSelectedBeneficiary(prefilledBeneficiary);
      setRecipientName(prefilledBeneficiary.name);
      setRecipientPhone(prefilledBeneficiary.phone);
      setReceiveCurrency(prefilledBeneficiary.preferredCurrency);
      setDeliveryMethod(prefilledBeneficiary.deliveryMethod === "debit_card" ? "bank_deposit" : prefilledBeneficiary.deliveryMethod);
      setAccountDetails(prefilledBeneficiary.accountNumber);
      setProviderName(prefilledBeneficiary.providerName);
    }
  }, [prefilledBeneficiary]);

  useEffect(() => {
    if (!isOpen) return;
    const timer = setInterval(() => {
      setRateLockTime(prev => (prev > 0 ? prev - 1 : 900));
    }, 1000);
    return () => clearInterval(timer);
  }, [isOpen]);

  if (!isOpen) return null;

  const targetCurr = currencies.find(c => c.code === receiveCurrency) || currencies[3];
  const fxRate = targetCurr.rateToUSD;
  const fee = deliverySpeed === "express" ? (targetCurr.feeFixedUSD || 0.99) : 0.00;
  const receiveAmount = sendAmount * fxRate;
  const totalPaid = sendAmount + fee;

  const formatTimer = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  const handleStartBiometricCheck = () => {
    setIsScanningBiometrics(true);
    setBiometricSuccess(false);

    setTimeout(() => {
      setIsScanningBiometrics(false);
      setBiometricSuccess(true);

      setTimeout(() => {
        executeFinalTransfer();
      }, 800);
    }, 2000);
  };

  const executeFinalTransfer = () => {
    const txId = `FP-${Math.floor(10000 + Math.random() * 90000)}-${receiveCurrency}`;
    const newTx: Transaction = {
      id: txId,
      senderName: "Fafa Touray (You)",
      recipientName: recipientName || "Beneficiary",
      recipientCountry: targetCurr.name,
      recipientFlag: targetCurr.flag,
      sendAmount,
      sendCurrency,
      receiveAmount,
      receiveCurrency,
      exchangeRate: fxRate,
      fee,
      totalPaid,
      paymentMethod,
      deliveryMethod,
      accountDetails: accountDetails || `${providerName} (${recipientPhone})`,
      status: "delivered",
      timestamp: new Date().toISOString(),
      e2eHash: `0x${Math.random().toString(16).substring(2, 10)}${Math.random().toString(16).substring(2, 10)}`,
      estimatedDelivery: deliverySpeed === "express" ? "Instant (1-2 mins)" : "Standard (1 business day)",
      note: transferNote,
      biometricVerified: true
    };

    setCreatedTx(newTx);
    onCompleteTransfer(newTx);
    setStep(5);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/60 backdrop-blur-md overflow-y-auto">
      <div className="bg-white border border-zinc-200 rounded-3xl w-full max-w-xl p-8 shadow-2xl relative my-8 text-zinc-900">
        
        {/* Header Bar */}
        <div className="flex items-center justify-between pb-4 border-b border-zinc-200 mb-6">
          <div>
            <div className="flex items-center space-x-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
              <h2 className="text-xl font-black uppercase tracking-tight text-zinc-900">Fafa Pay Remittance</h2>
            </div>
            <p className="text-xs font-bold uppercase tracking-wider text-zinc-400 mt-0.5">Step {step} of 5 • Real-time FX & Zero Hidden Fees</p>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-zinc-400 hover:text-zinc-900 bg-zinc-100 rounded-2xl transition-colors"
            id="close-send-modal-btn"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Rate Lock Timer Badge */}
        {step <= 3 && (
          <div className="mb-6 p-3 bg-zinc-50 border border-zinc-200 rounded-2xl flex items-center justify-between text-xs font-black uppercase tracking-wider">
            <div className="flex items-center space-x-2 text-zinc-700">
              <Clock className="w-4 h-4 text-emerald-500" />
              <span>FX Rate Locked: 1 USD = {fxRate.toFixed(2)} {receiveCurrency}</span>
            </div>
            <span className="font-black text-white bg-black px-2.5 py-1 rounded-xl">
              {formatTimer(rateLockTime)}
            </span>
          </div>
        )}

        {/* STEP 1: Amount & Currency Selection */}
        {step === 1 && (
          <div className="space-y-6">
            <div>
              <label className="block text-xs font-black uppercase tracking-widest text-zinc-400 mb-1.5">You Send</label>
              <div className="bg-zinc-50 border border-zinc-200 rounded-2xl p-4 flex items-center justify-between">
                <div className="flex items-center space-x-2 font-black text-lg">
                  <span>🇺🇸</span>
                  <span>USD</span>
                </div>
                <input
                  type="number"
                  value={sendAmount}
                  onChange={(e) => setSendAmount(Math.max(1, parseFloat(e.target.value) || 0))}
                  className="w-40 bg-transparent text-right font-black text-3xl focus:outline-none text-zinc-900"
                  min="1"
                  id="modal-send-amount-input"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-black uppercase tracking-widest text-zinc-400 mb-1.5">Recipient Currency</label>
              <div className="bg-zinc-50 border border-zinc-200 rounded-2xl p-4 flex items-center justify-between">
                <select
                  value={receiveCurrency}
                  onChange={(e) => setReceiveCurrency(e.target.value)}
                  className="bg-white border border-zinc-200 text-zinc-900 font-black text-sm rounded-xl px-3 py-2 focus:outline-none uppercase"
                  id="modal-receive-currency-select"
                >
                  {currencies.map(c => (
                    <option key={c.code} value={c.code}>
                      {c.flag} {c.code} - {c.name}
                    </option>
                  ))}
                </select>

                <div className="text-right font-black text-3xl text-emerald-600">
                  {receiveAmount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </div>
              </div>
            </div>

            {/* Delivery Speed Selector */}
            <div>
              <label className="block text-xs font-black uppercase tracking-widest text-zinc-400 mb-2">Delivery Speed & Fee</label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setDeliverySpeed("express")}
                  className={`p-4 rounded-2xl border-2 text-left transition-all ${
                    deliverySpeed === "express"
                      ? "border-black bg-zinc-100 text-zinc-900"
                      : "border-zinc-200 bg-zinc-50 text-zinc-500"
                  }`}
                  id="delivery-express-btn"
                >
                  <div className="flex items-center justify-between font-black text-xs mb-1 uppercase">
                    <span className="flex items-center space-x-1 text-emerald-600">
                      <Zap className="w-3.5 h-3.5" />
                      <span>Express Instant</span>
                    </span>
                    <span>${targetCurr.feeFixedUSD || 0.99}</span>
                  </div>
                  <p className="text-[11px] font-bold text-zinc-500 uppercase tracking-wider">Arrives in 1 - 2 mins</p>
                </button>

                <button
                  type="button"
                  onClick={() => setDeliverySpeed("standard")}
                  className={`p-4 rounded-2xl border-2 text-left transition-all ${
                    deliverySpeed === "standard"
                      ? "border-black bg-zinc-100 text-zinc-900"
                      : "border-zinc-200 bg-zinc-50 text-zinc-500"
                  }`}
                  id="delivery-standard-btn"
                >
                  <div className="flex items-center justify-between font-black text-xs mb-1 uppercase">
                    <span>Standard</span>
                    <span className="text-emerald-600">$0.00 FREE</span>
                  </div>
                  <p className="text-[11px] font-bold text-zinc-500 uppercase tracking-wider">Arrives next day</p>
                </button>
              </div>
            </div>

            {/* Fee Summary */}
            <div className="p-4 bg-zinc-50 border border-zinc-200 rounded-2xl text-xs space-y-2 text-zinc-600 font-bold uppercase tracking-wider">
              <div className="flex justify-between">
                <span>Transfer Amount:</span>
                <span className="text-zinc-900 font-black">${sendAmount.toFixed(2)} USD</span>
              </div>
              <div className="flex justify-between">
                <span>Transfer Fee:</span>
                <span className="text-zinc-900 font-black">${fee.toFixed(2)} USD</span>
              </div>
              <div className="flex justify-between font-black text-zinc-900 pt-2 border-t border-zinc-200">
                <span>Total Amount to Pay:</span>
                <span className="text-emerald-600 text-sm">${totalPaid.toFixed(2)} USD</span>
              </div>
            </div>

            <button
              onClick={() => setStep(2)}
              className="w-full py-4 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white font-black text-xs uppercase tracking-widest flex items-center justify-center space-x-2 transition-all active:scale-95"
              id="step1-continue-btn"
            >
              <span>Next: Recipient Details</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* STEP 2: Recipient Details */}
        {step === 2 && (
          <div className="space-y-6">
            {/* Choose from Beneficiaries */}
            <div>
              <label className="block text-xs font-black uppercase tracking-widest text-zinc-400 mb-2">Select Saved Recipient</label>
              <div className="flex items-center space-x-2 overflow-x-auto pb-2 scrollbar-none">
                {beneficiaries.map(ben => (
                  <button
                    key={ben.id}
                    type="button"
                    onClick={() => {
                      setSelectedBeneficiary(ben);
                      setRecipientName(ben.name);
                      setRecipientPhone(ben.phone);
                      setReceiveCurrency(ben.preferredCurrency);
                      setDeliveryMethod(ben.deliveryMethod === "debit_card" ? "bank_deposit" : ben.deliveryMethod);
                      setAccountDetails(ben.accountNumber);
                      setProviderName(ben.providerName);
                    }}
                    className={`px-4 py-2.5 rounded-2xl border-2 text-xs text-left shrink-0 transition-all flex items-center space-x-2 font-black uppercase tracking-wider ${
                      selectedBeneficiary?.id === ben.id
                        ? "bg-black border-black text-white"
                        : "bg-zinc-50 border-zinc-200 text-zinc-600 hover:border-zinc-400"
                    }`}
                  >
                    <span>{ben.flag}</span>
                    <span>{ben.name}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="relative flex items-center justify-center">
              <div className="border-t border-zinc-200 w-full" />
              <span className="absolute bg-white px-3 text-[10px] uppercase font-black tracking-widest text-zinc-400">Or Enter Details</span>
            </div>

            {/* Recipient Form Fields */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-black uppercase tracking-widest text-zinc-400 mb-1">Full Legal Name</label>
                <input
                  type="text"
                  value={recipientName}
                  onChange={(e) => setRecipientName(e.target.value)}
                  placeholder="e.g. Fatou Touray"
                  className="w-full bg-zinc-50 border border-zinc-200 rounded-2xl px-4 py-3 text-xs font-black uppercase text-zinc-900 focus:outline-none focus:border-black"
                  id="recipient-name-input"
                />
              </div>

              <div>
                <label className="block text-xs font-black uppercase tracking-widest text-zinc-400 mb-1">Phone Number</label>
                <input
                  type="text"
                  value={recipientPhone}
                  onChange={(e) => setRecipientPhone(e.target.value)}
                  placeholder="e.g. +220 782 9102"
                  className="w-full bg-zinc-50 border border-zinc-200 rounded-2xl px-4 py-3 text-xs font-black uppercase text-zinc-900 focus:outline-none focus:border-black"
                  id="recipient-phone-input"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-black uppercase tracking-widest text-zinc-400 mb-1">Payout Method</label>
              <div className="grid grid-cols-3 gap-3">
                <button
                  type="button"
                  onClick={() => setDeliveryMethod("mobile_wallet")}
                  className={`p-3 rounded-2xl border-2 text-center text-xs font-black uppercase tracking-wider transition-all ${
                    deliveryMethod === "mobile_wallet"
                      ? "bg-black border-black text-white"
                      : "bg-zinc-50 border-zinc-200 text-zinc-500"
                  }`}
                  id="payout-mobile-wallet-btn"
                >
                  <Smartphone className="w-4 h-4 mx-auto mb-1" />
                  <span>Mobile Wallet</span>
                </button>

                <button
                  type="button"
                  onClick={() => setDeliveryMethod("bank_deposit")}
                  className={`p-3 rounded-2xl border-2 text-center text-xs font-black uppercase tracking-wider transition-all ${
                    deliveryMethod === "bank_deposit"
                      ? "bg-black border-black text-white"
                      : "bg-zinc-50 border-zinc-200 text-zinc-500"
                  }`}
                  id="payout-bank-deposit-btn"
                >
                  <Building2 className="w-4 h-4 mx-auto mb-1" />
                  <span>Bank Deposit</span>
                </button>

                <button
                  type="button"
                  onClick={() => setDeliveryMethod("cash_pickup")}
                  className={`p-3 rounded-2xl border-2 text-center text-xs font-black uppercase tracking-wider transition-all ${
                    deliveryMethod === "cash_pickup"
                      ? "bg-black border-black text-white"
                      : "bg-zinc-50 border-zinc-200 text-zinc-500"
                  }`}
                  id="payout-cash-pickup-btn"
                >
                  <DollarSign className="w-4 h-4 mx-auto mb-1" />
                  <span>Cash Pickup</span>
                </button>
              </div>
            </div>

            <div>
              <label className="block text-xs font-black uppercase tracking-widest text-zinc-400 mb-1">
                {deliveryMethod === "mobile_wallet" ? "Mobile Wallet Provider & Number" : "Bank Name & Account / IBAN"}
              </label>
              <input
                type="text"
                value={accountDetails}
                onChange={(e) => setAccountDetails(e.target.value)}
                placeholder={deliveryMethod === "mobile_wallet" ? "e.g. Wave Gambia (+220 782 9102)" : "e.g. GTBank Account 0123456789"}
                className="w-full bg-zinc-50 border border-zinc-200 rounded-2xl px-4 py-3 text-xs font-black uppercase text-zinc-900 focus:outline-none focus:border-black"
                id="account-details-input"
              />
            </div>

            <div className="flex space-x-3 pt-2">
              <button
                onClick={() => setStep(1)}
                className="w-1/3 py-3.5 rounded-2xl bg-zinc-100 text-zinc-900 font-black text-xs uppercase tracking-widest"
              >
                Back
              </button>
              <button
                onClick={() => setStep(3)}
                disabled={!recipientName}
                className="w-2/3 py-3.5 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white font-black text-xs uppercase tracking-widest disabled:opacity-50 flex items-center justify-center space-x-2"
                id="step2-continue-btn"
              >
                <span>Next: Payment Method</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: Payment Source */}
        {step === 3 && (
          <div className="space-y-6">
            <label className="block text-xs font-black uppercase tracking-widest text-zinc-400 mb-1">Select Payment Source</label>
            
            <div className="space-y-3">
              <button
                type="button"
                onClick={() => setPaymentMethod("fafa_wallet")}
                className={`w-full p-4 rounded-2xl border-2 text-left flex items-center justify-between transition-all ${
                  paymentMethod === "fafa_wallet"
                    ? "border-black bg-zinc-100 text-zinc-900"
                    : "border-zinc-200 bg-zinc-50 text-zinc-500"
                }`}
                id="pay-fafa-wallet-btn"
              >
                <div className="flex items-center space-x-3">
                  <div className="p-2.5 bg-black text-white rounded-xl">
                    <Wallet className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-black text-xs uppercase text-zinc-900">Fafa Pay USD Balance</p>
                    <p className="text-[11px] font-bold text-zinc-500 uppercase tracking-wider">Available: $14,850.50 USD</p>
                  </div>
                </div>
                <span className="text-emerald-600 font-black text-xs uppercase">Recommended</span>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod("debit_card")}
                className={`w-full p-4 rounded-2xl border-2 text-left flex items-center justify-between transition-all ${
                  paymentMethod === "debit_card"
                    ? "border-black bg-zinc-100 text-zinc-900"
                    : "border-zinc-200 bg-zinc-50 text-zinc-500"
                }`}
                id="pay-debit-card-btn"
              >
                <div className="flex items-center space-x-3">
                  <div className="p-2.5 bg-zinc-200 text-zinc-900 rounded-xl">
                    <CreditCard className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-black text-xs uppercase text-zinc-900">Visa / Mastercard Debit</p>
                    <p className="text-[11px] font-bold text-zinc-500 uppercase tracking-wider">•••• 4892 (Chase Verified)</p>
                  </div>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod("bank_ach")}
                className={`w-full p-4 rounded-2xl border-2 text-left flex items-center justify-between transition-all ${
                  paymentMethod === "bank_ach"
                    ? "border-black bg-zinc-100 text-zinc-900"
                    : "border-zinc-200 bg-zinc-50 text-zinc-500"
                }`}
                id="pay-bank-ach-btn"
              >
                <div className="flex items-center space-x-3">
                  <div className="p-2.5 bg-zinc-200 text-zinc-900 rounded-xl">
                    <Building2 className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-black text-xs uppercase text-zinc-900">Direct Bank ACH / SEPA</p>
                    <p className="text-[11px] font-bold text-zinc-500 uppercase tracking-wider">Linked Account (Zero Surcharge)</p>
                  </div>
                </div>
              </button>
            </div>

            {/* Summary Review Box */}
            <div className="p-4 bg-zinc-50 border border-zinc-200 rounded-2xl text-xs space-y-2 uppercase font-black text-zinc-600 tracking-wider">
              <div className="flex justify-between">
                <span>Sending to:</span>
                <span className="text-zinc-900">{recipientName} ({targetCurr.flag} {targetCurr.name})</span>
              </div>
              <div className="flex justify-between">
                <span>Total Amount:</span>
                <span className="text-zinc-900">${totalPaid.toFixed(2)} USD</span>
              </div>
              <div className="flex justify-between">
                <span>Recipient Gets:</span>
                <span className="text-emerald-600 font-black text-sm">
                  {receiveAmount.toLocaleString(undefined, { minimumFractionDigits: 2 })} {receiveCurrency}
                </span>
              </div>
            </div>

            <div className="flex space-x-3 pt-2">
              <button
                onClick={() => setStep(2)}
                className="w-1/3 py-3.5 rounded-2xl bg-zinc-100 text-zinc-900 font-black text-xs uppercase tracking-widest"
              >
                Back
              </button>
              <button
                onClick={() => setStep(4)}
                className="w-2/3 py-4 rounded-2xl bg-black hover:bg-zinc-800 text-white font-black text-xs uppercase tracking-widest flex items-center justify-center space-x-2"
                id="step3-continue-btn"
              >
                <Lock className="w-4 h-4 text-emerald-400" />
                <span>Verify & Send</span>
              </button>
            </div>
          </div>
        )}

        {/* STEP 4: Biometric Authentication Check */}
        {step === 4 && (
          <div className="py-6 text-center space-y-6">
            <div className="w-24 h-24 mx-auto rounded-full bg-zinc-100 border-4 border-black flex items-center justify-center relative shadow-sm">
              {isScanningBiometrics && (
                <span className="absolute inset-0 rounded-full border-4 border-emerald-500 border-t-transparent animate-spin" />
              )}
              <ScanFace className={`w-12 h-12 ${biometricSuccess ? 'text-emerald-500' : 'text-zinc-900'}`} />
            </div>

            <div>
              <h3 className="text-xl font-black uppercase text-zinc-900">
                {isScanningBiometrics 
                  ? "Authenticating Biometrics..." 
                  : biometricSuccess 
                  ? "Identity Verified!" 
                  : "Face ID Protection"}
              </h3>
              <p className="text-xs font-bold uppercase tracking-wider text-zinc-500 mt-1 max-w-sm mx-auto">
                Fafa Pay requires biometric confirmation to authorize this ${totalPaid.toFixed(2)} USD transfer securely.
              </p>
            </div>

            {!isScanningBiometrics && !biometricSuccess && (
              <button
                onClick={handleStartBiometricCheck}
                className="w-full py-4 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white font-black text-xs uppercase tracking-widest flex items-center justify-center space-x-2"
                id="trigger-biometric-scan-btn"
              >
                <ScanFace className="w-5 h-5" />
                <span>Confirm with Face ID / Touch ID</span>
              </button>
            )}

            {isScanningBiometrics && (
              <p className="text-xs text-emerald-600 font-black uppercase tracking-widest animate-pulse">
                [AES-256-GCM Key Handshake Active]
              </p>
            )}
          </div>
        )}

        {/* STEP 5: Success Receipt */}
        {step === 5 && createdTx && (
          <div className="space-y-6 text-center py-2">
            <div className="w-20 h-20 mx-auto rounded-full bg-emerald-100 border-4 border-emerald-500 text-emerald-600 flex items-center justify-center">
              <CheckCircle2 className="w-12 h-12" />
            </div>

            <div>
              <span className="px-4 py-1.5 text-xs font-black uppercase tracking-widest bg-emerald-100 text-emerald-800 rounded-full">
                Transfer Complete
              </span>
              <h3 className="text-3xl font-black text-zinc-900 mt-3 uppercase tracking-tight">
                {createdTx.receiveAmount.toLocaleString()} {createdTx.receiveCurrency} Sent
              </h3>
              <p className="text-xs font-bold uppercase tracking-wider text-zinc-500 mt-1">
                Delivered to <strong className="text-zinc-900">{createdTx.recipientName}</strong> ({createdTx.accountDetails})
              </p>
            </div>

            {/* Receipt Summary Card */}
            <div className="bg-zinc-50 border border-zinc-200 rounded-2xl p-6 text-left space-y-3 font-bold text-xs text-zinc-600 uppercase tracking-wider">
              <div className="flex justify-between">
                <span>Reference:</span>
                <span className="font-black text-zinc-900">{createdTx.id}</span>
              </div>
              <div className="flex justify-between">
                <span>Encryption Hash:</span>
                <span className="text-emerald-600 truncate max-w-[180px] font-mono">{createdTx.e2eHash}</span>
              </div>
              <div className="flex justify-between">
                <span>Exchange Rate:</span>
                <span className="text-zinc-900">1 USD = {createdTx.exchangeRate.toFixed(2)} {createdTx.receiveCurrency}</span>
              </div>
              <div className="flex justify-between">
                <span>Total Paid:</span>
                <span className="font-black text-zinc-900">${createdTx.totalPaid.toFixed(2)} USD</span>
              </div>
            </div>

            <div className="flex space-x-3">
              <button
                onClick={onClose}
                className="w-full py-4 rounded-2xl bg-black hover:bg-zinc-800 text-white font-black text-xs uppercase tracking-widest"
                id="close-receipt-btn"
              >
                Return to Dashboard
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
