import { CurrencyRate, WalletBalance, Transaction, Beneficiary, RateAlert, NotificationItem } from "../types";

export const INITIAL_CURRENCIES: CurrencyRate[] = [
  { code: "USD", name: "US Dollar", symbol: "$", flag: "🇺🇸", rateToUSD: 1.0, change24h: 0.0, feeFixedUSD: 0.0, popular: true },
  { code: "EUR", name: "Euro", symbol: "€", flag: "🇪🇺", rateToUSD: 0.922, change24h: 0.15, feeFixedUSD: 0.0, popular: true },
  { code: "GBP", name: "British Pound", symbol: "£", flag: "🇬🇧", rateToUSD: 0.785, change24h: -0.08, feeFixedUSD: 0.0, popular: true },
  { code: "GMD", name: "Gambian Dalasi", symbol: "D", flag: "🇬🇲", rateToUSD: 68.50, change24h: 0.10, feeFixedUSD: 0.99, popular: true },
  { code: "NGN", name: "Nigerian Naira", symbol: "₦", flag: "🇳🇬", rateToUSD: 1530.00, change24h: -0.85, feeFixedUSD: 0.99, popular: true },
  { code: "KES", name: "Kenyan Shilling", symbol: "KSh", flag: "🇰🇪", rateToUSD: 129.50, change24h: 0.12, feeFixedUSD: 0.99, popular: true },
  { code: "GHS", name: "Ghanaian Cedi", symbol: "GH₵", flag: "🇬🇭", rateToUSD: 15.20, change24h: -0.30, feeFixedUSD: 0.99, popular: true },
  { code: "INR", name: "Indian Rupee", symbol: "₹", flag: "🇮🇳", rateToUSD: 83.45, change24h: 0.05, feeFixedUSD: 0.99, popular: true },
  { code: "PHP", name: "Philippine Peso", symbol: "₱", flag: "🇵🇭", rateToUSD: 58.10, change24h: -0.15, feeFixedUSD: 0.99, popular: true },
  { code: "CAD", name: "Canadian Dollar", symbol: "CA$", flag: "🇨🇦", rateToUSD: 1.365, change24h: 0.04, feeFixedUSD: 0.0, popular: true },
  { code: "AUD", name: "Australian Dollar", symbol: "A$", flag: "🇦🇺", rateToUSD: 1.528, change24h: -0.22, feeFixedUSD: 0.0 },
  { code: "JPY", name: "Japanese Yen", symbol: "¥", flag: "🇯🇵", rateToUSD: 154.20, change24h: 0.45, feeFixedUSD: 0.0 },
  { code: "BDT", name: "Bangladeshi Taka", symbol: "৳", flag: "🇧🇩", rateToUSD: 117.50, change24h: 0.08, feeFixedUSD: 0.99 },
  { code: "ZAR", name: "South African Rand", symbol: "R", flag: "🇿🇦", rateToUSD: 18.25, change24h: 0.32, feeFixedUSD: 0.99 },
  { code: "XOF", name: "CFA Franc (Senegal/Mali)", symbol: "CFA", flag: "🇸🇳", rateToUSD: 604.80, change24h: 0.15, feeFixedUSD: 0.99 },
  { code: "CHF", name: "Swiss Franc", symbol: "CHF", flag: "🇨🇭", rateToUSD: 0.892, change24h: 0.02, feeFixedUSD: 0.0 },
  { code: "SGD", name: "Singapore Dollar", symbol: "S$", flag: "🇸🇬", rateToUSD: 1.348, change24h: -0.05, feeFixedUSD: 0.0 },
  { code: "BRL", name: "Brazilian Real", symbol: "R$", flag: "🇧🇷", rateToUSD: 5.42, change24h: -0.40, feeFixedUSD: 1.49 },
  { code: "MXN", name: "Mexican Peso", symbol: "MX$", flag: "🇲🇽", rateToUSD: 18.15, change24h: 0.18, feeFixedUSD: 0.99 },
  { code: "AED", name: "UAE Dirham", symbol: "AED", flag: "🇦🇪", rateToUSD: 3.673, change24h: 0.00, feeFixedUSD: 0.0 }
];

export const INITIAL_WALLETS: WalletBalance[] = [
  { code: "USD", name: "US Dollar Wallet", amount: 14850.50, symbol: "$", flag: "🇺🇸" },
  { code: "EUR", name: "Euro Wallet", amount: 3200.00, symbol: "€", flag: "🇪🇺" },
  { code: "GBP", name: "British Pound Wallet", amount: 2150.75, symbol: "£", flag: "🇬🇧" },
  { code: "GMD", name: "Gambian Dalasi Wallet", amount: 125000.00, symbol: "D", flag: "🇬🇲" },
  { code: "NGN", name: "Nigerian Naira Wallet", amount: 1850000.00, symbol: "₦", flag: "🇳🇬" },
  { code: "KES", name: "Kenyan Shilling Wallet", amount: 245000.00, symbol: "KSh", flag: "🇰🇪" }
];

export const INITIAL_BENEFICIARIES: Beneficiary[] = [
  {
    id: "ben-1",
    name: "Fatou Touray",
    email: "fatou.touray@fafa.gm",
    phone: "+220 782 9102",
    country: "Gambia",
    flag: "🇬🇲",
    preferredCurrency: "GMD",
    deliveryMethod: "mobile_wallet",
    accountNumber: "+220 782 9102 (Wave Mobile)",
    providerName: "Wave Gambia Wallet",
    avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
    lastTransferDate: "2026-08-04T14:22:00Z"
  },
  {
    id: "ben-2",
    name: "Amina Adeleke",
    email: "amina.a@mail.ng",
    phone: "+234 803 123 4567",
    country: "Nigeria",
    flag: "🇳🇬",
    preferredCurrency: "NGN",
    deliveryMethod: "bank_deposit",
    accountNumber: "0123456789",
    providerName: "Guaranty Trust Bank (GTB)",
    avatarUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80",
    lastTransferDate: "2026-08-01T09:15:00Z"
  },
  {
    id: "ben-3",
    name: "David Ochieng",
    email: "dochieng@kenya.co.ke",
    phone: "+254 712 345 678",
    country: "Kenya",
    flag: "🇰🇪",
    preferredCurrency: "KES",
    deliveryMethod: "mobile_wallet",
    accountNumber: "+254 712 345 678",
    providerName: "Safaricom M-Pesa",
    avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
    lastTransferDate: "2026-07-28T16:40:00Z"
  },
  {
    id: "ben-4",
    name: "Rajesh Patel",
    email: "rajesh.patel@mumbai.in",
    phone: "+91 98765 43210",
    country: "India",
    flag: "🇮🇳",
    preferredCurrency: "INR",
    deliveryMethod: "bank_deposit",
    accountNumber: "HDFC0001234 - 50100239120",
    providerName: "HDFC Bank",
    avatarUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80",
    lastTransferDate: "2026-07-20T11:05:00Z"
  },
  {
    id: "ben-5",
    name: "Sophie Laurent",
    email: "sophie.laurent@paris.fr",
    phone: "+33 6 12 34 56 78",
    country: "France",
    flag: "🇫🇷",
    preferredCurrency: "EUR",
    deliveryMethod: "bank_deposit",
    accountNumber: "FR76 3000 4012 3456 7890 1234 567",
    providerName: "BNP Paribas SEPA",
    avatarUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80",
    lastTransferDate: "2026-07-15T18:30:00Z"
  }
];

export const INITIAL_TRANSACTIONS: Transaction[] = [
  {
    id: "FP-89210-GMD",
    senderName: "Fafa Touray (You)",
    recipientName: "Fatou Touray",
    recipientCountry: "Gambia",
    recipientFlag: "🇬🇲",
    sendAmount: 350.00,
    sendCurrency: "USD",
    receiveAmount: 23975.00,
    receiveCurrency: "GMD",
    exchangeRate: 68.50,
    fee: 0.99,
    totalPaid: 350.99,
    paymentMethod: "fafa_wallet",
    deliveryMethod: "mobile_wallet",
    accountDetails: "Wave Gambia (+220 782 9102)",
    status: "delivered",
    timestamp: "2026-08-05T18:32:10Z",
    e2eHash: "0x89f2a7b3c1094e1d89201fba428",
    estimatedDelivery: "Instant (Delivered)",
    note: "Monthly family support",
    biometricVerified: true
  },
  {
    id: "FP-77412-NGN",
    senderName: "Fafa Touray (You)",
    recipientName: "Amina Adeleke",
    recipientCountry: "Nigeria",
    recipientFlag: "🇳🇬",
    sendAmount: 500.00,
    sendCurrency: "USD",
    receiveAmount: 765000.00,
    receiveCurrency: "NGN",
    exchangeRate: 1530.00,
    fee: 0.99,
    totalPaid: 500.99,
    paymentMethod: "debit_card",
    deliveryMethod: "bank_deposit",
    accountDetails: "GTBank (0123456789)",
    status: "delivered",
    timestamp: "2026-08-01T09:15:00Z",
    e2eHash: "0x44c102a9e3b8f102948a31c009b",
    estimatedDelivery: "Instant (Delivered)",
    note: "Business supply invoice",
    biometricVerified: true
  },
  {
    id: "FP-65209-KES",
    senderName: "Fafa Touray (You)",
    recipientName: "David Ochieng",
    recipientCountry: "Kenya",
    recipientFlag: "🇰🇪",
    sendAmount: 200.00,
    sendCurrency: "USD",
    receiveAmount: 25900.00,
    receiveCurrency: "KES",
    exchangeRate: 129.50,
    fee: 0.99,
    totalPaid: 200.99,
    paymentMethod: "fafa_wallet",
    deliveryMethod: "mobile_wallet",
    accountDetails: "Safaricom M-Pesa (+254 712 345 678)",
    status: "delivered",
    timestamp: "2026-07-28T16:40:00Z",
    e2eHash: "0x12d93e882b01c4091a0988c5f01",
    estimatedDelivery: "Instant (Delivered)",
    note: "Tech consultation fee",
    biometricVerified: true
  },
  {
    id: "FP-54190-EUR",
    senderName: "Fafa Touray (You)",
    recipientName: "Sophie Laurent",
    recipientCountry: "France",
    recipientFlag: "🇫🇷",
    sendAmount: 1000.00,
    sendCurrency: "USD",
    receiveAmount: 922.00,
    receiveCurrency: "EUR",
    exchangeRate: 0.922,
    fee: 0.00,
    totalPaid: 1000.00,
    paymentMethod: "bank_ach",
    deliveryMethod: "bank_deposit",
    accountDetails: "BNP Paribas SEPA (FR76 ... 567)",
    status: "delivered",
    timestamp: "2026-07-15T18:30:00Z",
    e2eHash: "0x9810a4f3e2b109c8723401fa218",
    estimatedDelivery: "Same-Day SEPA Instant",
    note: "Rental deposit refund",
    biometricVerified: true
  },
  {
    id: "FP-41098-INR",
    senderName: "Fafa Touray (You)",
    recipientName: "Rajesh Patel",
    recipientCountry: "India",
    recipientFlag: "🇮🇳",
    sendAmount: 450.00,
    sendCurrency: "USD",
    receiveAmount: 37552.50,
    receiveCurrency: "INR",
    exchangeRate: 83.45,
    fee: 0.99,
    totalPaid: 450.99,
    paymentMethod: "apple_pay",
    deliveryMethod: "bank_deposit",
    accountDetails: "HDFC Bank (HDFC0001234)",
    status: "delivered",
    timestamp: "2026-07-20T11:05:00Z",
    e2eHash: "0x773a19b02e9f8a310c4902b1129",
    estimatedDelivery: "Instant (Delivered)",
    note: "Software development project",
    biometricVerified: true
  }
];

export const INITIAL_RATE_ALERTS: RateAlert[] = [
  {
    id: "ra-1",
    fromCurrency: "USD",
    toCurrency: "GMD",
    targetRate: 70.00,
    currentRate: 68.50,
    isTriggered: false,
    createdAt: "2026-08-02T10:00:00Z"
  },
  {
    id: "ra-2",
    fromCurrency: "USD",
    toCurrency: "NGN",
    targetRate: 1550.00,
    currentRate: 1530.00,
    isTriggered: false,
    createdAt: "2026-08-01T12:30:00Z"
  }
];

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: "notif-1",
    title: "Transfer Delivered to Gambia",
    message: "23,975.00 GMD has been successfully delivered to Fatou Touray via Wave Gambia.",
    timestamp: "10 minutes ago",
    type: "transfer",
    read: false,
    transactionId: "FP-89210-GMD"
  },
  {
    id: "notif-2",
    title: "Passkey Biometric Verified",
    message: "Device authenticated via Apple Face ID / Passkey (AES-256-GCM session established).",
    timestamp: "1 hour ago",
    type: "security",
    read: false
  },
  {
    id: "notif-3",
    title: "Zero-Fee Promotion Active",
    message: "Enjoy $0 transaction fees on all cross-border bank deposits over $1,000 USD equivalent this month!",
    timestamp: "1 day ago",
    type: "system",
    read: true
  }
];
