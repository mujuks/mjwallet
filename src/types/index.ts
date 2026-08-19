export enum Currency {
  KES = "KES",
  USD = "USD",
}

export enum TransactionType {
  SEND = "SEND",
  RECEIVE = "RECEIVE",
  DEPOSIT = "DEPOSIT",
  WITHDRAWAL = "WITHDRAWAL",
  CONVERSION = "CONVERSION",
  PAYMENT = "PAYMENT",
  FEE = "FEE",
}

export enum TransactionStatus {
  PENDING = "PENDING",
  COMPLETED = "COMPLETED",
  FAILED = "FAILED",
  CANCELLED = "CANCELLED",
  REVERSED = "REVERSED",
}

export enum LedgerAccountType {
  ASSET = "ASSET",
  LIABILITY = "LIABILITY",
  EQUITY = "EQUITY",
  REVENUE = "REVENUE",
  EXPENSE = "EXPENSE",
}

export enum UserRole {
  CUSTOMER = "CUSTOMER",
  MERCHANT = "MERCHANT",
  ADMIN = "ADMIN",
}

export enum MerchantType {
  INDIVIDUAL = "INDIVIDUAL",
  BUSINESS = "BUSINESS",
  ENTERPRISE = "ENTERPRISE",
}

export enum NotificationType {
  TRANSACTION = "TRANSACTION",
  SECURITY = "SECURITY",
  PROMOTION = "PROMOTION",
  SYSTEM = "SYSTEM",
  KYC = "KYC",
}

export enum DevicePlatform {
  IOS = "IOS",
  ANDROID = "ANDROID",
  WEB = "WEB",
}

export enum FraudSeverity {
  LOW = "LOW",
  MEDIUM = "MEDIUM",
  HIGH = "HIGH",
  CRITICAL = "CRITICAL",
}

export enum FeeType {
  PERCENTAGE = "PERCENTAGE",
  FLAT = "FLAT",
  TIERED = "TIERED",
}

export enum IntervalPeriod {
  DAILY = "DAILY",
  WEEKLY = "WEEKLY",
  MONTHLY = "MONTHLY",
  YEARLY = "YEARLY",
}

export interface CurrencyConfig {
  symbol: string;
  code: Currency;
  name: string;
  decimals: number;
  minorUnitMultiplier: number;
}

export interface Wallet {
  id: string;
  userId: string;
  name: string;
  currency: Currency;
  balance: number;
  availableBalance: number;
  lockedBalance: number;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface WalletAccount {
  id: string;
  walletId: string;
  accountNumber: string;
  accountName: string;
  bankName: string;
  bankCode: string;
  isDefault: boolean;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface Transaction {
  id: string;
  walletId: string;
  userId: string;
  type: TransactionType;
  status: TransactionStatus;
  amount: number;
  fee: number;
  totalAmount: number;
  currency: Currency;
  description: string;
  reference: string;
  counterpartyId?: string;
  counterpartyName?: string;
  counterpartyAccount?: string;
  metadata?: Record<string, unknown>;
  exchangeRate?: number;
  convertedAmount?: number;
  convertedCurrency?: Currency;
  failureReason?: string;
  completedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface ExchangeRate {
  id: string;
  fromCurrency: Currency;
  toCurrency: Currency;
  rate: number;
  inverseRate: number;
  provider: string;
  validFrom: Date;
  validTo: Date;
  createdAt: Date;
}

export interface Fee {
  id: string;
  name: string;
  description: string;
  type: FeeType;
  amount: number;
  currency: Currency;
  minAmount?: number;
  maxAmount?: number;
  transactionType: TransactionType;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface FeeRule {
  id: string;
  feeId: string;
  minRange: number;
  maxRange: number;
  feeAmount: number;
  feePercentage: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface LedgerAccount {
  id: string;
  code: string;
  name: string;
  type: LedgerAccountType;
  currency: Currency;
  balance: number;
  isActive: boolean;
  parentId?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface LedgerEntry {
  id: string;
  transactionId: string;
  accountId: string;
  debit: number;
  credit: number;
  balance: number;
  description: string;
  createdAt: Date;
}

export interface User {
  id: string;
  email: string;
  phoneNumber: string;
  firstName: string;
  lastName: string;
  middleName?: string;
  role: UserRole;
  isVerified: boolean;
  isKycComplete: boolean;
  kycLevel: number;
  avatarUrl?: string;
  dateOfBirth?: Date;
  nationality?: string;
  idType?: string;
  idNumber?: string;
  referralCode: string;
  referredBy?: string;
  isActive: boolean;
  lastLoginAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface SecuritySettings {
  userId: string;
  twoFactorEnabled: boolean;
  twoFactorMethod?: string;
  pinEnabled: boolean;
  pinHash?: string;
  biometricEnabled: boolean;
  loginNotifications: boolean;
  transactionNotifications: boolean;
  sessionTimeout: number;
  maxLoginAttempts: number;
  lockoutDuration: number;
  lastPasswordChange?: Date;
  passwordExpiresAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface SavingsGoal {
  id: string;
  userId: string;
  walletId: string;
  name: string;
  description?: string;
  targetAmount: number;
  currentAmount: number;
  currency: Currency;
  deadline?: Date;
  isActive: boolean;
  isCompleted: boolean;
  autoSaveEnabled: boolean;
  autoSaveAmount?: number;
  autoSaveFrequency?: IntervalPeriod;
  icon?: string;
  color?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface PaymentLink {
  id: string;
  userId: string;
  merchantId?: string;
  title: string;
  description?: string;
  amount?: number;
  currency: Currency;
  isFixedAmount: boolean;
  isActive: boolean;
  isUsed: boolean;
  expiresAt?: Date;
  maxUses?: number;
  currentUses: number;
  callbackUrl?: string;
  metadata?: Record<string, unknown>;
  qrCodeUrl?: string;
  shortUrl?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface MerchantAccount {
  id: string;
  userId: string;
  businessName: string;
  businessType: MerchantType;
  businessRegistrationNumber?: string;
  taxIdentificationNumber?: string;
  businessEmail: string;
  businessPhone: string;
  businessAddress: string;
  businessCity: string;
  businessCountry: string;
  logoUrl?: string;
  websiteUrl?: string;
  description?: string;
  settlementCycle: IntervalPeriod;
  settlementBankAccount?: string;
  isActive: boolean;
  isVerified: boolean;
  commissionRate: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface Beneficiary {
  id: string;
  userId: string;
  name: string;
  phoneNumber?: string;
  email?: string;
  bankName?: string;
  bankCode?: string;
  accountNumber?: string;
  accountName?: string;
  currency: Currency;
  isVerified: boolean;
  isFavorite: boolean;
  lastUsedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface Notification {
  id: string;
  userId: string;
  type: NotificationType;
  title: string;
  message: string;
  data?: Record<string, unknown>;
  isRead: boolean;
  readAt?: Date;
  createdAt: Date;
}

export interface Device {
  id: string;
  userId: string;
  name: string;
  platform: DevicePlatform;
  deviceId: string;
  pushToken?: string;
  ip?: string;
  userAgent?: string;
  lastActiveAt: Date;
  isTrusted: boolean;
  createdAt: Date;
}

export interface Session {
  id: string;
  userId: string;
  deviceId: string;
  token: string;
  refreshToken: string;
  ip?: string;
  userAgent?: string;
  isActive: boolean;
  expiresAt: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface AuditLog {
  id: string;
  userId: string;
  action: string;
  resource: string;
  resourceId: string;
  oldValue?: Record<string, unknown>;
  newValue?: Record<string, unknown>;
  ip?: string;
  userAgent?: string;
  createdAt: Date;
}

export interface FraudEvent {
  id: string;
  userId: string;
  transactionId?: string;
  type: string;
  severity: FraudSeverity;
  description: string;
  evidence?: Record<string, unknown>;
  isResolved: boolean;
  resolvedBy?: string;
  resolvedAt?: Date;
  resolution?: string;
  createdAt: Date;
}

export interface CurrencyConversion {
  id: string;
  userId: string;
  walletId: string;
  fromCurrency: Currency;
  toCurrency: Currency;
  fromAmount: number;
  toAmount: number;
  exchangeRate: number;
  fee: number;
  createdAt: Date;
}

export interface ValidationResult {
  isValid: boolean;
  errors: string[];
}

export interface PaginationParams {
  page: number;
  limit: number;
  sortBy?: string;
  sortOrder?: "asc" | "desc";
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNext: boolean;
    hasPrevious: boolean;
  };
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message: string;
  errors?: string[];
  timestamp: string;
}

export interface ApiError {
  code: string;
  message: string;
  details?: Record<string, unknown>;
  timestamp: string;
}

export interface LoginRequest {
  email: string;
  password: string;
  deviceId: string;
}

export interface LoginResponse {
  user: User;
  token: string;
  refreshToken: string;
  expiresAt: Date;
}

export interface RegisterRequest {
  email: string;
  password: string;
  phoneNumber: string;
  firstName: string;
  lastName: string;
  referralCode?: string;
}

export interface SendMoneyRequest {
  recipientIdentifier: string;
  amount: number;
  currency: Currency;
  description: string;
  pin: string;
}

export interface DepositRequest {
  amount: number;
  currency: Currency;
  paymentMethod: string;
  accountId?: string;
}

export interface WithdrawRequest {
  amount: number;
  currency: Currency;
  bankAccountId: string;
  pin: string;
}

export interface ConvertCurrencyRequest {
  fromCurrency: Currency;
  toCurrency: Currency;
  amount: number;
  pin: string;
}

export interface TransactionFilter {
  type?: TransactionType;
  status?: TransactionStatus;
  currency?: Currency;
  startDate?: Date;
  endDate?: Date;
  minAmount?: number;
  maxAmount?: number;
  search?: string;
}
