import { useState, useEffect, useCallback } from "react";
import { supabase } from "@/integrations/supabase/client";

export interface ThrvexGame {
  id: string;
  game_uid: string;
  provider_name: string;
  game_name: string;
}

export function useThrvexProviders() {
  const [providers, setProviders] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetch = async () => {
      try {
        const { data, error } = await supabase.functions.invoke("thrvex-games", {
          body: null,
          method: "GET",
        });
        // Edge function GET not supported via invoke, use fetch directly
      } catch {}
      
      // Use direct fetch since invoke doesn't support GET query params well
      try {
        const projId = import.meta.env.VITE_SUPABASE_PROJECT_ID;
        const resp = await fetch(
          `https://${projId}.supabase.co/functions/v1/thrvex-games?action=providers`
        );
        const json = await resp.json();
        setProviders(json.data || []);
      } catch (e) {
        console.error("Failed to fetch providers:", e);
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, []);

  return { providers, loading };
}

export function useThrvexGames(provider: string | null) {
  const [games, setGames] = useState<ThrvexGame[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!provider) {
      setGames([]);
      return;
    }
    
    const fetchGames = async () => {
      setLoading(true);
      try {
        const projId = import.meta.env.VITE_SUPABASE_PROJECT_ID;
        const resp = await fetch(
          `https://${projId}.supabase.co/functions/v1/thrvex-games?action=games&provider=${encodeURIComponent(provider)}`
        );
        const json = await resp.json();
        setGames(json.data || []);
      } catch (e) {
        console.error("Failed to fetch games:", e);
      } finally {
        setLoading(false);
      }
    };
    fetchGames();
  }, [provider]);

  return { games, loading };
}
