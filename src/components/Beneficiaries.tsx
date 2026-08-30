import React, { useState } from "react";
import { 
  Users, 
  UserPlus, 
  Search, 
  Send, 
  Trash2, 
  Edit3, 
  Phone, 
  Mail, 
  Building2, 
  Smartphone, 
  CheckCircle2, 
  X 
} from "lucide-react";
import { Beneficiary } from "../types";

interface BeneficiariesProps {
  beneficiaries: Beneficiary[];
  onAddBeneficiary: (ben: Beneficiary) => void;
  onDeleteBeneficiary: (id: string) => void;
  onOpenSendModal: (ben: Beneficiary) => void;
}

export const Beneficiaries: React.FC<BeneficiariesProps> = ({
  beneficiaries,
  onAddBeneficiary,
  onDeleteBeneficiary,
  onOpenSendModal
}) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // Form State
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [country, setCountry] = useState("Gambia");
  const [flag, setFlag] = useState("🇬🇲");
  const [currency, setCurrency] = useState("GMD");
  const [deliveryMethod, setDeliveryMethod] = useState<"bank_deposit" | "mobile_wallet" | "cash_pickup">("mobile_wallet");
  const [providerName, setProviderName] = useState("Wave Gambia");
  const [accountNumber, setAccountNumber] = useState("");

  const filtered = beneficiaries.filter(b => 
    b.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    b.country.toLowerCase().includes(searchTerm.toLowerCase()) ||
    b.providerName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone) return;

    const newBen: Beneficiary = {
      id: `ben-${Date.now()}`,
      name,
      email,
      phone,
      country,
      flag,
      preferredCurrency: currency,
      deliveryMethod,
      accountNumber: accountNumber || phone,
      providerName,
      avatarUrl: `https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80`
    };

    onAddBeneficiary(newBen);
    setIsAddModalOpen(false);
    // Reset Form
    setName("");
    setPhone("");
    setAccountNumber("");
  };

  return (
    <div className="space-y-8 pb-12">
      
      {/* Title Bar */}
      <div className="bg-white border border-zinc-200 rounded-3xl p-8 shadow-sm space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2">
              <Users className="w-5 h-5 text-emerald-500" />
              <h1 className="text-2xl font-black uppercase tracking-tight text-zinc-900">Saved Contacts</h1>
            </div>
            <p className="text-xs font-bold uppercase tracking-wider text-zinc-400 mt-1">
              Recipient directory for instant 1-click global money transfers.
            </p>
          </div>

          <button
            onClick={() => setIsAddModalOpen(true)}
            className="px-5 py-3.5 rounded-2xl bg-black hover:bg-zinc-800 text-white font-black text-xs uppercase tracking-widest shadow-md flex items-center space-x-2 transition-all"
            id="add-beneficiary-btn"
          >
            <UserPlus className="w-4 h-4" />
            <span>Add New Recipient</span>
          </button>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="w-4 h-4 text-zinc-400 absolute left-4 top-3.5" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search saved contacts by name, country or provider..."
            className="w-full bg-zinc-50 border border-zinc-200 rounded-2xl pl-11 pr-4 py-3 text-xs font-black uppercase text-zinc-900 focus:outline-none focus:border-black"
            id="beneficiary-search-input"
          />
        </div>
      </div>

      {/* Grid of Beneficiaries */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map(ben => (
          <div key={ben.id} className="bg-white border border-zinc-200 rounded-3xl p-6 shadow-sm hover:border-zinc-300 transition-all flex flex-col justify-between">
            <div>
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <img 
                    src={ben.avatarUrl} 
                    alt={ben.name} 
                    className="w-12 h-12 rounded-2xl object-cover border border-zinc-200" 
                  />
                  <div>
                    <h3 className="text-sm font-black uppercase text-zinc-900 flex items-center space-x-1.5">
                      <span>{ben.name}</span>
                      <span>{ben.flag}</span>
                    </h3>
                    <p className="text-xs font-bold uppercase text-zinc-400 tracking-wider">{ben.country}</p>
                  </div>
                </div>

                <button
                  onClick={() => onDeleteBeneficiary(ben.id)}
                  className="p-2 text-zinc-400 hover:text-rose-600 rounded-xl hover:bg-zinc-100 transition-colors"
                  title="Remove Contact"
                  id={`delete-beneficiary-${ben.id}`}
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <div className="bg-zinc-50 border border-zinc-200 rounded-2xl p-4 text-xs font-black uppercase tracking-wider text-zinc-700 space-y-2 mb-6">
                <div className="flex items-center space-x-2 truncate">
                  <Smartphone className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span className="truncate">{ben.providerName}</span>
                </div>
                <div className="flex items-center space-x-2 truncate">
                  <Phone className="w-4 h-4 text-zinc-400 shrink-0" />
                  <span>{ben.phone}</span>
                </div>
                <div className="flex items-center space-x-2 truncate">
                  <Building2 className="w-4 h-4 text-zinc-400 shrink-0" />
                  <span className="truncate">{ben.accountNumber}</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => onOpenSendModal(ben)}
              className="w-full py-3.5 rounded-2xl bg-black hover:bg-zinc-800 text-white font-black text-xs uppercase tracking-widest flex items-center justify-center space-x-2 transition-colors"
              id={`quick-send-to-${ben.id}`}
            >
              <Send className="w-3.5 h-3.5" />
              <span>Send Money</span>
            </button>
          </div>
        ))}
      </div>

      {/* Add Beneficiary Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/60 backdrop-blur-md">
          <div className="bg-white border border-zinc-200 rounded-3xl w-full max-w-md p-8 shadow-2xl relative text-zinc-900 space-y-6">
            <div className="flex items-center justify-between border-b border-zinc-200 pb-4">
              <h3 className="text-lg font-black uppercase tracking-tight text-zinc-900">Add Recipient</h3>
              <button
                onClick={() => setIsAddModalOpen(false)}
                className="p-2 text-zinc-400 hover:text-zinc-900 rounded-2xl bg-zinc-100"
                id="close-add-ben-modal-btn"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-black uppercase tracking-wider text-zinc-700 mb-2">Recipient Legal Name</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Fatou Touray"
                  className="w-full bg-zinc-50 border border-zinc-200 rounded-2xl p-3 text-xs font-black text-zinc-900 focus:outline-none focus:border-black"
                  id="add-ben-name-input"
                />
              </div>

              <div>
                <label className="block text-xs font-black uppercase tracking-wider text-zinc-700 mb-2">Country & Currency</label>
                <select
                  value={country}
                  onChange={(e) => {
                    const c = e.target.value;
                    setCountry(c);
                    if (c === "Gambia") { setFlag("🇬🇲"); setCurrency("GMD"); setProviderName("Wave Gambia"); }
                    else if (c === "Nigeria") { setFlag("🇳🇬"); setCurrency("NGN"); setProviderName("GTBank Nigeria"); }
                    else if (c === "Kenya") { setFlag("🇰🇪"); setCurrency("KES"); setProviderName("Safaricom M-Pesa"); }
                    else if (c === "India") { setFlag("🇮🇳"); setCurrency("INR"); setProviderName("HDFC Bank"); }
                  }}
                  className="w-full bg-zinc-50 border border-zinc-200 rounded-2xl p-3 text-xs font-black uppercase text-zinc-900 focus:outline-none"
                  id="add-ben-country-select"
                >
                  <option value="Gambia">🇬🇲 Gambia (GMD)</option>
                  <option value="Nigeria">🇳🇬 Nigeria (NGN)</option>
                  <option value="Kenya">🇰🇪 Kenya (KES)</option>
                  <option value="India">🇮🇳 India (INR)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-black uppercase tracking-wider text-zinc-700 mb-2">Mobile / Phone</label>
                <input
                  type="text"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="e.g. +220 782 9102"
                  className="w-full bg-zinc-50 border border-zinc-200 rounded-2xl p-3 text-xs font-black text-zinc-900 focus:outline-none focus:border-black"
                  id="add-ben-phone-input"
                />
              </div>

              <div>
                <label className="block text-xs font-black uppercase tracking-wider text-zinc-700 mb-2">Provider / Bank / Wallet</label>
                <input
                  type="text"
                  value={providerName}
                  onChange={(e) => setProviderName(e.target.value)}
                  placeholder="e.g. Wave Gambia, M-Pesa"
                  className="w-full bg-zinc-50 border border-zinc-200 rounded-2xl p-3 text-xs font-black text-zinc-900 focus:outline-none focus:border-black"
                  id="add-ben-provider-input"
                />
              </div>

              <div>
                <label className="block text-xs font-black uppercase tracking-wider text-zinc-700 mb-2">Account / Wallet ID</label>
                <input
                  type="text"
                  value={accountNumber}
                  onChange={(e) => setAccountNumber(e.target.value)}
                  placeholder="Account number or wallet ID"
                  className="w-full bg-zinc-50 border border-zinc-200 rounded-2xl p-3 text-xs font-black text-zinc-900 focus:outline-none focus:border-black"
                  id="add-ben-account-input"
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 rounded-2xl bg-black hover:bg-zinc-800 text-white font-black text-xs uppercase tracking-widest mt-2"
                id="save-beneficiary-submit-btn"
              >
                Save Recipient
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
