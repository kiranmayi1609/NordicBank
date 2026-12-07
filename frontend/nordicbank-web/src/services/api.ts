
import type { Account, Transaction } from "../types/types";

const API_BASE_URL = "https://localhost:7005/api";

// Get all accounts
export async function getAccounts(): Promise<Account[]> {
  const response = await fetch(`${API_BASE_URL}/Accounts`);

  if (!response.ok) {
    throw new Error("Failed to fetch accounts");
  }

  return response.json();
}

// Get one account
export async function getAccountById(id: number): Promise<Account> {
  const response = await fetch(`${API_BASE_URL}/Accounts/${id}`);

  if (!response.ok) {
    throw new Error("Failed to fetch account");
  }

  return response.json();
}

// Get all transactions
export async function getTransactions(): Promise<Transaction[]> {
  const response = await fetch(`${API_BASE_URL}/Transactions`);

  if (!response.ok) {
    throw new Error("Failed to fetch transactions");
  }

  return response.json();
}
