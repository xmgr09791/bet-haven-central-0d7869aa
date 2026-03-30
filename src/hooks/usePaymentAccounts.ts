import { useState, useEffect, useCallback } from "react";
import { supabase } from "@/integrations/supabase/client";

interface PaymentAccount {
  id: string;
  type: "upi" | "bank";
  label: string;
  upi_id: string | null;
  bank_name: string | null;
  account_number: string | null;
  ifsc_code: string | null;
  holder_name: string | null;
  is_active: boolean;
  usage_count: number;
}

/**
 * Returns one active payment account using round-robin rotation.
 * Uses localStorage counter to rotate across accounts.
 */
export function usePaymentAccounts() {
  const [accounts, setAccounts] = useState<PaymentAccount[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchAccounts = useCallback(async () => {
    setLoading(true);
    const { data } = await supabase
      .from("payment_accounts" as any)
      .select("*")
      .eq("is_active", true)
      .order("usage_count", { ascending: true });
    if (data) setAccounts(data as any[]);
    setLoading(false);
  }, []);

  useEffect(() => { fetchAccounts(); }, [fetchAccounts]);

  const getRotatedAccount = useCallback((type: "upi" | "bank"): PaymentAccount | null => {
    const filtered = accounts.filter((a) => a.type === type);
    if (filtered.length === 0) return null;

    // Round-robin using localStorage counter
    const key = `payment_rotation_${type}`;
    const idx = parseInt(localStorage.getItem(key) || "0", 10);
    const account = filtered[idx % filtered.length];
    localStorage.setItem(key, String((idx + 1) % filtered.length));
    return account;
  }, [accounts]);

  const incrementUsage = useCallback(async (accountId: string) => {
    const acc = accounts.find((a) => a.id === accountId);
    if (!acc) return;
    await supabase
      .from("payment_accounts" as any)
      .update({ usage_count: acc.usage_count + 1 } as any)
      .eq("id", accountId);
  }, [accounts]);

  const upiAccounts = accounts.filter((a) => a.type === "upi");
  const bankAccounts = accounts.filter((a) => a.type === "bank");

  return { accounts, upiAccounts, bankAccounts, loading, getRotatedAccount, incrementUsage, fetchAccounts };
}
