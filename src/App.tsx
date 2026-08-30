/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { Header } from "./components/Header";
import { Dashboard } from "./components/Dashboard";
import { SendMoneyModal } from "./components/SendMoneyModal";
import { TransactionHistory } from "./components/TransactionHistory";
import { CurrencyConverter } from "./components/CurrencyConverter";
import { Beneficiaries } from "./components/Beneficiaries";
import { SecurityCenter } from "./components/SecurityCenter";
import { SupportChat } from "./components/SupportChat";
import { NotificationCenter } from "./components/NotificationCenter";
import { DeviceFrame } from "./components/DeviceFrame";

import { 
  INITIAL_CURRENCIES, 
  INITIAL_WALLETS, 
  INITIAL_BENEFICIARIES, 
  INITIAL_TRANSACTIONS, 
  INITIAL_RATE_ALERTS, 
  INITIAL_NOTIFICATIONS 
} from "./data/mockData";

import { 
  CurrencyRate, 
  WalletBalance, 
  Beneficiary, 
  Transaction, 
  RateAlert, 
  NotificationItem, 
  DeviceView, 
  ActiveTab 
} from "./types";

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>("dashboard");
  const [deviceView, setDeviceView] = useState<DeviceView>("desktop");

  const [currencies, setCurrencies] = useState<CurrencyRate[]>(INITIAL_CURRENCIES);
  const [wallets, setWallets] = useState<WalletBalance[]>(INITIAL_WALLETS);
  const [beneficiaries, setBeneficiaries] = useState<Beneficiary[]>(INITIAL_BENEFICIARIES);
  const [transactions, setTransactions] = useState<Transaction[]>(INITIAL_TRANSACTIONS);
  const [rateAlerts, setRateAlerts] = useState<RateAlert[]>(INITIAL_RATE_ALERTS);
  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);

  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [isSendModalOpen, setIsSendModalOpen] = useState(false);
  const [prefilledBeneficiary, setPrefilledBeneficiary] = useState<Beneficiary | null>(null);
  const [selectedTx, setSelectedTx] = useState<Transaction | null>(null);

  const [isBiometricActive, setIsBiometricActive] = useState(true);

  // Fetch live FX rates from server on mount
  useEffect(() => {
    fetch("/api/fx-rates")
      .then(res => res.json())
      .then(data => {
        if (data.rates) {
          setCurrencies(prev => prev.map(c => {
            if (data.rates[c.code]) {
              return {
                ...c,
                rateToUSD: data.rates[c.code].rate,
                change24h: data.rates[c.code].change24h
              };
            }
            return c;
          }));
        }
      })
      .catch(err => console.log("Using cached FX rates"));
  }, []);

  const handleOpenSendModal = (ben?: Beneficiary | null) => {
    if (ben) {
      setPrefilledBeneficiary(ben);
    } else {
      setPrefilledBeneficiary(null);
    }
    setIsSendModalOpen(true);
  };

  const handleCompleteTransfer = (newTx: Transaction) => {
    setTransactions(prev => [newTx, ...prev]);

    // Push notification trigger
    const newNotif: NotificationItem = {
      id: `notif-${Date.now()}`,
      title: `Transfer Delivered to ${newTx.recipientName}`,
      message: `${newTx.receiveAmount.toLocaleString()} ${newTx.receiveCurrency} sent via ${newTx.deliveryMethod.replace('_', ' ')}. E2E Encrypted.`,
      timestamp: "Just now",
      type: "transfer",
      read: false,
      transactionId: newTx.id
    };

    setNotifications(prev => [newNotif, ...prev]);

    // Deduct from wallet if USD
    if (newTx.sendCurrency === "USD") {
      setWallets(prev => prev.map(w => {
        if (w.code === "USD") {
          return { ...w, amount: Math.max(0, w.amount - newTx.totalPaid) };
        }
        return w;
      }));
    }
  };

  const handleAddBeneficiary = (newBen: Beneficiary) => {
    setBeneficiaries(prev => [newBen, ...prev]);
  };

  const handleDeleteBeneficiary = (id: string) => {
    setBeneficiaries(prev => prev.filter(b => b.id !== id));
  };

  const handleAddRateAlert = (alert: RateAlert) => {
    setRateAlerts(prev => [alert, ...prev]);
  };

  const handleMarkAllNotifsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  return (
    <DeviceFrame
      deviceView={deviceView}
      activeTab={activeTab}
      setActiveTab={setActiveTab}
    >
      <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-emerald-500 selection:text-slate-950">
        
        {/* Navigation Header */}
        <Header
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          deviceView={deviceView}
          setDeviceView={setDeviceView}
          notifications={notifications}
          setIsNotifOpen={setIsNotifOpen}
          isNotifOpen={isNotifOpen}
          onOpenSendModal={() => handleOpenSendModal(null)}
          isBiometricActive={isBiometricActive}
          onToggleBiometrics={() => setIsBiometricActive(!isBiometricActive)}
        />

        {/* Main Body View Switching */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
          
          {activeTab === "dashboard" && (
            <Dashboard
              wallets={wallets}
              transactions={transactions}
              beneficiaries={beneficiaries}
              currencies={currencies}
              onOpenSendModal={(ben) => handleOpenSendModal(ben)}
              onViewTransaction={(tx) => {
                setSelectedTx(tx);
                setActiveTab("history");
              }}
              onNavigateTab={(tab) => setActiveTab(tab)}
              isBiometricActive={isBiometricActive}
            />
          )}

          {activeTab === "send" && (
            <div className="py-4">
              <Dashboard
                wallets={wallets}
                transactions={transactions}
                beneficiaries={beneficiaries}
                currencies={currencies}
                onOpenSendModal={(ben) => handleOpenSendModal(ben)}
                onViewTransaction={(tx) => {
                  setSelectedTx(tx);
                  setActiveTab("history");
                }}
                onNavigateTab={(tab) => setActiveTab(tab)}
                isBiometricActive={isBiometricActive}
              />
            </div>
          )}

          {activeTab === "history" && (
            <TransactionHistory
              transactions={transactions}
              selectedTx={selectedTx}
              onCloseSelectedTx={() => setSelectedTx(null)}
            />
          )}

          {activeTab === "converter" && (
            <CurrencyConverter
              currencies={currencies}
              rateAlerts={rateAlerts}
              onAddRateAlert={handleAddRateAlert}
              onOpenSendModal={() => handleOpenSendModal(null)}
            />
          )}

          {activeTab === "beneficiaries" && (
            <Beneficiaries
              beneficiaries={beneficiaries}
              onAddBeneficiary={handleAddBeneficiary}
              onDeleteBeneficiary={handleDeleteBeneficiary}
              onOpenSendModal={(ben) => handleOpenSendModal(ben)}
            />
          )}

          {activeTab === "security" && (
            <SecurityCenter
              isBiometricActive={isBiometricActive}
              onToggleBiometrics={() => setIsBiometricActive(!isBiometricActive)}
            />
          )}

          {activeTab === "support" && (
            <SupportChat />
          )}

        </main>

        {/* Send Money Interactive Modal */}
        <SendMoneyModal
          isOpen={isSendModalOpen || activeTab === "send"}
          onClose={() => {
            setIsSendModalOpen(false);
            if (activeTab === "send") setActiveTab("dashboard");
          }}
          currencies={currencies}
          beneficiaries={beneficiaries}
          wallets={wallets}
          prefilledBeneficiary={prefilledBeneficiary}
          onCompleteTransfer={handleCompleteTransfer}
          isBiometricActive={isBiometricActive}
        />

        {/* Push Notifications Drawer */}
        <NotificationCenter
          isOpen={isNotifOpen}
          onClose={() => setIsNotifOpen(false)}
          notifications={notifications}
          onMarkAllRead={handleMarkAllNotifsRead}
        />

        {/* Footer */}
        <footer className="border-t border-slate-800 bg-slate-900/50 py-8 mt-12 text-center text-xs text-slate-500">
          <div className="max-w-7xl mx-auto px-4 space-y-2">
            <p className="font-bold text-slate-400">Fafa Pay Inc. • Ultra-Secure Cross-Border Remittances</p>
            <p>Protected by 256-bit AES Encryption, WebAuthn Biometrics, and Real-Time FX Liquidity Engines.</p>
            <p className="text-[10px] text-slate-600 font-mono pt-2">Licensed Global Money Services Business • Version 1.0.4</p>
          </div>
        </footer>

      </div>
    </DeviceFrame>
  );
}
