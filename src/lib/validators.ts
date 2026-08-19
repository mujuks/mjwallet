import { Currency } from "@/types";
import type { ValidationResult } from "@/types";
import { TRANSACTION_LIMITS } from "./constants";

function ok(): ValidationResult {
  return { isValid: true, errors: [] };
}

function fail(errors: string[]): ValidationResult {
  return { isValid: false, errors };
}

export function validateEmail(email: string): ValidationResult {
  const errors: string[] = [];
  if (!email || email.trim().length === 0) {
    errors.push("Email is required");
    return fail(errors);
  }
  const trimmed = email.trim().toLowerCase();
  if (trimmed.length > 254) {
    errors.push("Email is too long");
  }
  const re = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;
  if (!re.test(trimmed)) {
    errors.push("Invalid email format");
  }
  return errors.length > 0 ? fail(errors) : ok();
}

export function validatePassword(password: string): ValidationResult {
  const errors: string[] = [];
  if (!password) {
    errors.push("Password is required");
    return fail(errors);
  }
  if (password.length < 8) {
    errors.push("Password must be at least 8 characters long");
  }
  if (password.length > 128) {
    errors.push("Password must be less than 128 characters");
  }
  if (!/[A-Z]/.test(password)) {
    errors.push("Password must contain at least one uppercase letter");
  }
  if (!/[a-z]/.test(password)) {
    errors.push("Password must contain at least one lowercase letter");
  }
  if (!/[0-9]/.test(password)) {
    errors.push("Password must contain at least one number");
  }
  if (!/[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/.test(password)) {
    errors.push("Password must contain at least one special character");
  }
  return errors.length > 0 ? fail(errors) : ok();
}

export function validatePhoneNumber(phone: string): ValidationResult {
  const errors: string[] = [];
  if (!phone || phone.trim().length === 0) {
    errors.push("Phone number is required");
    return fail(errors);
  }
  const cleaned = phone.replace(/[\s\-().]/g, "");
  if (!/^\+?[0-9]{10,15}$/.test(cleaned)) {
    errors.push("Invalid phone number format");
    return fail(errors);
  }
  if (cleaned.startsWith("+254")) {
    const local = cleaned.slice(4);
    if (local.length !== 9) {
      errors.push("Kenyan phone number must have 9 digits after +254");
    }
    if (!/^[17]/.test(local)) {
      errors.push("Kenyan phone number must start with 07xx or 01xx");
    }
  } else if (!cleaned.startsWith("+")) {
    errors.push("Phone number must include country code (e.g. +254)");
  }
  return errors.length > 0 ? fail(errors) : ok();
}

export function validateAmount(
  amount: number,
  currency: Currency,
  limitType: "single" | "daily" | "monthly" = "single"
): ValidationResult {
  const errors: string[] = [];
  const limits = TRANSACTION_LIMITS[currency];

  if (amount === null || amount === undefined || isNaN(amount)) {
    errors.push("Amount is required");
    return fail(errors);
  }

  if (amount <= 0) {
    errors.push("Amount must be greater than zero");
    return fail(errors);
  }

  const decimals = String(amount).split(".")[1];
  if (decimals && decimals.length > 2) {
    errors.push("Amount cannot have more than 2 decimal places");
  }

  if (limitType === "single") {
    if (amount < limits.single.min) {
      errors.push(
        `Minimum amount is ${currency} ${limits.single.min.toLocaleString()}`
      );
    }
    if (amount > limits.single.max) {
      errors.push(
        `Maximum amount is ${currency} ${limits.single.max.toLocaleString()}`
      );
    }
  }

  return errors.length > 0 ? fail(errors) : ok();
}

export function validatePIN(pin: string): ValidationResult {
  const errors: string[] = [];
  if (!pin) {
    errors.push("PIN is required");
    return fail(errors);
  }
  if (pin.length !== 6) {
    errors.push("PIN must be exactly 6 digits");
  }
  if (!/^[0-9]{6}$/.test(pin)) {
    errors.push("PIN must contain only numbers");
  }
  if (/^0{6}$/.test(pin)) {
    errors.push("PIN cannot be all zeros");
  }
  if (/^(\d)\1{5}$/.test(pin)) {
    errors.push("PIN cannot be all the same digit");
  }
  return errors.length > 0 ? fail(errors) : ok();
}

export function validateName(name: string, field = "Name"): ValidationResult {
  const errors: string[] = [];
  if (!name || name.trim().length === 0) {
    errors.push(`${field} is required`);
    return fail(errors);
  }
  const trimmed = name.trim();
  if (trimmed.length < 2) {
    errors.push(`${field} must be at least 2 characters`);
  }
  if (trimmed.length > 100) {
    errors.push(`${field} must be less than 100 characters`);
  }
  if (!/^[a-zA-ZÀ-ÿ\s'-]+$/.test(trimmed)) {
    errors.push(`${field} contains invalid characters`);
  }
  return errors.length > 0 ? fail(errors) : ok();
}

export function validateOTP(otp: string): ValidationResult {
  const errors: string[] = [];
  if (!otp) {
    errors.push("OTP is required");
    return fail(errors);
  }
  if (otp.length !== 6) {
    errors.push("OTP must be exactly 6 digits");
  }
  if (!/^[0-9]{6}$/.test(otp)) {
    errors.push("OTP must contain only numbers");
  }
  return errors.length > 0 ? fail(errors) : ok();
}
