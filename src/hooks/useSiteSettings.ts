import { useState, useEffect, useCallback } from "react";
import { supabase } from "@/integrations/supabase/client";

export interface SiteSettings {
  [key: string]: string;
}

export function useSiteSettings() {
  const [settings, setSettings] = useState<SiteSettings>({});
  const [loading, setLoading] = useState(true);

  const fetchSettings = useCallback(async () => {
    setLoading(true);
    const { data } = await supabase
      .from("site_settings")
      .select("key, value");
    if (data) {
      const map: SiteSettings = {};
      (data as any[]).forEach((s) => { map[s.key] = s.value; });
      setSettings(map);
    }
    setLoading(false);
  }, []);

  useEffect(() => { fetchSettings(); }, [fetchSettings]);

  const updateSetting = useCallback(async (key: string, value: string) => {
    await supabase
      .from("site_settings")
      .update({ value, updated_at: new Date().toISOString() })
      .eq("key", key);
    setSettings((prev) => ({ ...prev, [key]: value }));
  }, []);

  const updateMultiple = useCallback(async (updates: Record<string, string>) => {
    const promises = Object.entries(updates).map(([key, value]) =>
      supabase
        .from("site_settings")
        .update({ value, updated_at: new Date().toISOString() })
        .eq("key", key)
    );
    await Promise.all(promises);
    setSettings((prev) => ({ ...prev, ...updates }));
  }, []);

  return { settings, loading, fetchSettings, updateSetting, updateMultiple };
}
