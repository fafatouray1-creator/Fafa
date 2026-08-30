import React, { useState } from "react";
import { 
  History, 
  Search, 
  Filter, 
  Download, 
  CheckCircle2, 
  Clock, 
  ShieldCheck, 
  ArrowUpRight, 
  X, 
  Copy, 
  FileText, 
  Share2,
  ExternalLink,
  ChevronRight
} from "lucide-react";
import { Transaction } from "../types";

interface TransactionHistoryProps {
  transactions: Transaction[];
  selectedTx?: Transaction | null;
  onCloseSelectedTx?: () => void;
}

export const TransactionHistory: React.FC<TransactionHistoryProps> = ({
  transactions,
  selectedTx: initialSelectedTx,
  onCloseSelectedTx
}) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [activeTxModal, setActiveTxModal] = useState<Transaction | null>(initialSelectedTx || null);
  const [copiedHash, setCopiedHash] = useState(false);

  const filteredTransactions = transactions.filter(tx => {
    const matchesSearch = 
      tx.recipientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tx.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tx.recipientCountry.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tx.receiveCurrency.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === "all" || tx.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleCopyHash = (hash: string) => {
    navigator.clipboard.writeText(hash);
    setCopiedHash(true);
    setTimeout(() => setCopiedHash(false), 2000);
  };

  return (
    <div className="space-y-8 pb-12">
      
      {/* Header Banner */}
      <div className="bg-white border border-zinc-200 rounded-3xl p-8 shadow-sm space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2">
              <History className="w-5 h-5 text-emerald-500" />
              <h1 className="text-2xl font-black uppercase tracking-tight text-zinc-900">Audit Ledger & Receipts</h1>
            </div>
            <p className="text-xs font-bold uppercase tracking-wider text-zinc-400 mt-1">
              Complete cross-border transaction history with cryptographic proof hashes.
            </p>
          </div>

          <div className="flex items-center space-x-3">
            <span className="px-4 py-2 bg-zinc-100 border border-zinc-200 rounded-full text-xs font-black uppercase tracking-wider text-zinc-600">
              Total Recorded: <strong className="text-zinc-900">{transactions.length}</strong>
            </span>
          </div>
        </div>

        {/* Search & Filter Bar */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-zinc-400 absolute left-4 top-3.5" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by recipient name, ID, or currency..."
              className="w-full bg-zinc-50 border border-zinc-200 rounded-2xl pl-11 pr-4 py-3 text-xs font-black uppercase text-zinc-900 focus:outline-none focus:border-black"
              id="transaction-search-input"
            />
          </div>

          <div className="flex items-center space-x-2">
            <Filter className="w-4 h-4 text-zinc-400 shrink-0" />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="bg-zinc-50 border border-zinc-200 rounded-2xl px-4 py-3 text-xs font-black uppercase text-zinc-900 focus:outline-none"
              id="transaction-status-filter"
            >
              <option value="all">All Statuses</option>
              <option value="delivered">Delivered</option>
              <option value="in_transit">In Transit</option>
              <option value="initiated">Initiated</option>
            </select>
          </div>
        </div>
      </div>

      {/* Transactions List Table */}
      <div className="bg-white border border-zinc-200 rounded-3xl p-8 shadow-sm">
        {filteredTransactions.length === 0 ? (
          <div className="py-12 text-center text-zinc-400 space-y-2">
            <History className="w-10 h-10 mx-auto text-zinc-300" />
            <p className="text-sm font-black uppercase text-zinc-900">No transactions found</p>
            <p className="text-xs font-bold uppercase tracking-wider text-zinc-400">Try adjusting search or filters.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {filteredTransactions.map(tx => (
              <div
                key={tx.id}
                onClick={() => setActiveTxModal(tx)}
                className="p-4 bg-zinc-50 hover:bg-zinc-100 rounded-2xl border border-zinc-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4 cursor-pointer transition-colors"
                id={`tx-list-item-${tx.id}`}
              >
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-black text-white rounded-2xl flex items-center justify-center font-black text-xl shrink-0">
                    {tx.recipientFlag}
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <p className="text-sm font-black uppercase text-zinc-900">{tx.recipientName}</p>
                      <span className="px-2.5 py-0.5 text-[10px] font-black uppercase tracking-wider bg-zinc-200 text-zinc-800 rounded-full">
                        {tx.status}
                      </span>
                    </div>
                    <p className="text-xs font-bold text-zinc-400 uppercase tracking-wider mt-0.5">
                      ID: {tx.id} • {new Date(tx.timestamp).toLocaleDateString()}
                    </p>
                  </div>
                </div>

                <div className="text-left sm:text-right">
                  <p className="text-base font-black text-zinc-900">-${tx.sendAmount.toFixed(2)} USD</p>
                  <p className="text-xs font-black text-emerald-600 uppercase">+{tx.receiveAmount.toLocaleString()} {tx.receiveCurrency}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Transaction Details & Digital Receipt Modal */}
      {activeTxModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/60 backdrop-blur-md">
          <div className="bg-white border border-zinc-200 rounded-3xl w-full max-w-lg p-8 shadow-2xl relative my-8 text-zinc-900 space-y-6">
            
            <div className="flex items-center justify-between border-b border-zinc-200 pb-4">
              <div className="flex items-center space-x-2">
                <FileText className="w-5 h-5 text-emerald-500" />
                <h3 className="text-lg font-black uppercase tracking-tight text-zinc-900">Transfer Receipt</h3>
              </div>
              <button
                onClick={() => {
                  setActiveTxModal(null);
                  if (onCloseSelectedTx) onCloseSelectedTx();
                }}
                className="p-2 text-zinc-400 hover:text-zinc-900 bg-zinc-100 rounded-2xl"
                id="close-tx-details-modal-btn"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Recipient & Amount Highlight */}
            <div className="bg-zinc-50 border border-zinc-200 rounded-2xl p-6 text-center">
              <span className="text-4xl mb-2 block">{activeTxModal.recipientFlag}</span>
              <h4 className="text-xl font-black uppercase text-zinc-900">{activeTxModal.recipientName}</h4>
              <p className="text-xs font-bold text-zinc-400 uppercase tracking-widest mb-4">{activeTxModal.recipientCountry}</p>
              
              <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl">
                <p className="text-[10px] font-black text-emerald-800 uppercase tracking-widest">Delivered Amount</p>
                <p className="text-3xl font-black text-emerald-600">
                  {activeTxModal.receiveAmount.toLocaleString()} {activeTxModal.receiveCurrency}
                </p>
              </div>
            </div>

            {/* 4-Stage Tracking Status Timeline */}
            <div className="space-y-3">
              <p className="text-xs font-black uppercase tracking-widest text-zinc-400">Transfer Timeline</p>
              <div className="space-y-2 border-l-2 border-emerald-500 pl-4 text-xs font-bold uppercase tracking-wider text-zinc-600">
                <div className="relative">
                  <span className="absolute -left-[21px] top-1 w-2.5 h-2.5 rounded-full bg-emerald-500" />
                  <p className="font-black text-zinc-900">1. Initiated ({new Date(activeTxModal.timestamp).toLocaleTimeString()})</p>
                </div>

                <div className="relative">
                  <span className="absolute -left-[21px] top-1 w-2.5 h-2.5 rounded-full bg-emerald-500" />
                  <p className="font-black text-zinc-900">2. Biometric Signature Cleared</p>
                </div>

                <div className="relative">
                  <span className="absolute -left-[21px] top-1 w-2.5 h-2.5 rounded-full bg-emerald-500" />
                  <p className="font-black text-zinc-900">3. Liquidity Converted (1 USD = {activeTxModal.exchangeRate.toFixed(2)} {activeTxModal.receiveCurrency})</p>
                </div>

                <div className="relative">
                  <span className="absolute -left-[21px] top-1 w-2.5 h-2.5 rounded-full bg-emerald-500" />
                  <p className="font-black text-emerald-600">4. Delivered to {activeTxModal.deliveryMethod.replace('_', ' ')}</p>
                </div>
              </div>
            </div>

            {/* Encryption Checksum Box */}
            <div className="p-4 bg-zinc-50 border border-zinc-200 rounded-2xl flex items-center justify-between text-xs font-bold uppercase tracking-wider text-zinc-600">
              <div>
                <p className="text-[10px] font-black text-zinc-400">Cryptographic Hash</p>
                <p className="text-emerald-600 font-black truncate max-w-[240px] font-mono">{activeTxModal.e2eHash}</p>
              </div>
              <button
                onClick={() => handleCopyHash(activeTxModal.e2eHash)}
                className="p-2 bg-zinc-200 hover:bg-zinc-300 rounded-xl text-zinc-900"
                title="Copy Encryption Hash"
                id="copy-e2e-hash-btn"
              >
                <Copy className="w-4 h-4" />
              </button>
            </div>

            <button
              onClick={() => {
                setActiveTxModal(null);
                if (onCloseSelectedTx) onCloseSelectedTx();
              }}
              className="w-full py-4 rounded-2xl bg-black hover:bg-zinc-800 text-white font-black text-xs uppercase tracking-widest"
              id="close-tx-receipt-modal-btn"
            >
              Close Receipt
            </button>

          </div>
        </div>
      )}

    </div>
  );
};
