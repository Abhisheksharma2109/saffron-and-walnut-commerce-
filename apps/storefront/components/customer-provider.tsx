"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";

export type Customer = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  createdAt: string;
};

type RegisterInput = {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
};

type LoginInput = {
  email: string;
  password: string;
};

type StoredCustomer = Customer & {
  password: string;
};

type CustomerContextValue = {
  customer: Customer | null;
  login: (input: LoginInput) => Promise<Customer>;
  register: (input: RegisterInput) => Promise<Customer>;
  socialLogin: (provider: "google" | "facebook") => Promise<Customer>;
  logout: () => void;
};

const CustomerContext = createContext<CustomerContextValue | null>(null);
const CUSTOMERS_KEY = "saffron-walnut-customers";
const SESSION_KEY = "saffron-walnut-session";

function readCustomers(): StoredCustomer[] {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(window.localStorage.getItem(CUSTOMERS_KEY) ?? "[]") as StoredCustomer[];
  } catch {
    return [];
  }
}

function writeCustomers(customers: StoredCustomer[]) {
  window.localStorage.setItem(CUSTOMERS_KEY, JSON.stringify(customers));
}

function toPublicCustomer(customer: StoredCustomer): Customer {
  const { password: _password, ...publicCustomer } = customer;
  return publicCustomer;
}

export function CustomerProvider({ children }: { children: React.ReactNode }) {
  const [customer, setCustomer] = useState<Customer | null>(null);

  useEffect(() => {
    const sessionEmail = window.localStorage.getItem(SESSION_KEY);
    if (!sessionEmail) return;
    const storedCustomer = readCustomers().find((item) => item.email === sessionEmail);
    if (storedCustomer) {
      setCustomer(toPublicCustomer(storedCustomer));
    }
  }, []);

  const value = useMemo<CustomerContextValue>(() => ({
    customer,
    async login(input) {
      const storedCustomer = readCustomers().find((item) => item.email.toLowerCase() === input.email.toLowerCase());
      if (!storedCustomer || storedCustomer.password !== input.password) {
        throw new Error("No matching local customer account was found");
      }

      const publicCustomer = toPublicCustomer(storedCustomer);
      window.localStorage.setItem(SESSION_KEY, storedCustomer.email);
      setCustomer(publicCustomer);
      return publicCustomer;
    },
    async register(input) {
      const customers = readCustomers();
      const existing = customers.find((item) => item.email.toLowerCase() === input.email.toLowerCase());
      if (existing) {
        throw new Error("A customer with this email already exists");
      }

      const storedCustomer: StoredCustomer = {
        id: `cus_${Date.now()}`,
        firstName: input.firstName,
        lastName: input.lastName,
        email: input.email,
        password: input.password,
        createdAt: new Date().toISOString()
      };

      writeCustomers([...customers, storedCustomer]);
      window.localStorage.setItem(SESSION_KEY, storedCustomer.email);
      const publicCustomer = toPublicCustomer(storedCustomer);
      setCustomer(publicCustomer);
      return publicCustomer;
    },
    async socialLogin(provider) {
      const email = provider === "google" ? "google.customer@saffronwalnut.demo" : "facebook.customer@saffronwalnut.demo";
      const customers = readCustomers();
      const existing = customers.find((item) => item.email === email);
      const storedCustomer: StoredCustomer = existing ?? {
        id: `cus_${provider}_${Date.now()}`,
        firstName: provider === "google" ? "Google" : "Facebook",
        lastName: "Customer",
        email,
        password: `oauth:${provider}`,
        createdAt: new Date().toISOString()
      };

      if (!existing) {
        writeCustomers([...customers, storedCustomer]);
      }

      window.localStorage.setItem(SESSION_KEY, storedCustomer.email);
      const publicCustomer = toPublicCustomer(storedCustomer);
      setCustomer(publicCustomer);
      return publicCustomer;
    },
    logout() {
      window.localStorage.removeItem(SESSION_KEY);
      setCustomer(null);
    }
  }), [customer]);

  return <CustomerContext.Provider value={value}>{children}</CustomerContext.Provider>;
}

export function useCustomer() {
  const value = useContext(CustomerContext);
  if (!value) {
    throw new Error("useCustomer must be used inside CustomerProvider");
  }
  return value;
}
