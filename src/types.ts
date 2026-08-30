export interface CurrencyRate {
  code: string;
  name: string;
  symbol: string;
  flag: string;
  rateToUSD: number; // How many units of currency = 1 USD
  change24h: number;
  feeFixedUSD: number;
  popular?: boolean;
}

export interface WalletBalance {
  code: string;
  name: string;
  amount: number;
  symbol: string;
  flag: string;
}

export type TransactionStatus =
  | "initiated"
  | "security_verified"
  | "in_transit"
  | "cleared"
  | "delivered"
  | "failed";

export interface Transaction {
  id: string; // e.g. "FP-2026-84920"
  senderName: string;
  recipientName: string;
  recipientCountry: string;
  recipientFlag: string;
  sendAmount: number;
  sendCurrency: string;
  receiveAmount: number;
  receiveCurrency: string;
  exchangeRate: number;
  fee: number;
  totalPaid: number;
  paymentMethod: "fafa_wallet" | "debit_card" | "bank_ach" | "apple_pay";
  deliveryMethod: "bank_deposit" | "mobile_wallet" | "cash_pickup" | "debit_card";
  accountDetails: string;
  status: TransactionStatus;
  timestamp: string; // ISO String or readable format
  e2eHash: string; // Encryption checksum hash
  estimatedDelivery: string; // e.g. "Instant (1-2 mins)"
  note?: string;
  biometricVerified: boolean;
}

export interface Beneficiary {
  id: string;
  name: string;
  email: string;
  phone: string;
  country: string;
  flag: string;
  preferredCurrency: string;
  deliveryMethod: "bank_deposit" | "mobile_wallet" | "cash_pickup" | "debit_card";
  accountNumber: string;
  providerName: string; // e.g. "GTBank", "M-Pesa", "Wave", "Gambia Trust"
  avatarUrl?: string;
  lastTransferDate?: string;
}

export interface RateAlert {
  id: string;
  fromCurrency: string;
  toCurrency: string;
  targetRate: number;
  currentRate: number;
  isTriggered: boolean;
  createdAt: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  timestamp: string;
  type: "transfer" | "security" | "rate_alert" | "system";
  read: boolean;
  transactionId?: string;
}

export interface SupportMessage {
  id: string;
  sender: "user" | "bot" | "agent";
  text: string;
  timestamp: string;
  suggestedActions?: string[];
  source?: string;
}

export type DeviceView = "desktop" | "ios" | "android";
export type ActiveTab =
  | "dashboard"
  | "send"
  | "history"
  | "converter"
  | "beneficiaries"
  | "security"
  | "support";
