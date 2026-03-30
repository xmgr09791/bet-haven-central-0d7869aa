import { useState, useEffect } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import type {} from "@/contexts/AuthContext";
import { Loader2, X, Maximize2, Minimize2, RotateCcw, WifiOff } from "lucide-react";

const GamePlayer = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { currentUser, isLoggedIn, loading: authLoading } = useAuth();
  const [gameUrl, setGameUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const gameId = searchParams.get("id");
  const gameName = searchParams.get("name") || "Game";

  useEffect(() => {
    // Wait for auth to finish loading
    if (authLoading) return;

    // Auth finished but profile may still be loading (setTimeout in AuthContext)
    // If authUser exists but currentUser is null, wait for profile to populate
    if (authUser && !currentUser) return;

    if (!isLoggedIn || !currentUser || !gameId) {
      setError(!gameId ? "Invalid game" : "Login required to play games");
      setLoading(false);
      return;
    }

    const launchGame = async () => {
      try {
        const { data, error: fnError } = await supabase.functions.invoke("game-launch", {
          body: { gameid: gameId, userid: currentUser.profileId },
        });
        if (fnError || !data?.url) {
          setError("Game launch failed. Please try again.");
          return;
        }
        setGameUrl(data.url);
      } catch {
        setError("Could not connect to game server.");
      } finally {
        setLoading(false);
      }
    };

    launchGame();
  }, [gameId, currentUser, isLoggedIn, authLoading]);

  const handleClose = () => {
    navigate("/casino");
  };

  const handleFullscreen = () => {
    const el = document.documentElement;
    if (!isFullscreen) {
      el.requestFullscreen?.();
    } else {
      document.exitFullscreen?.();
    }
    setIsFullscreen(!isFullscreen);
  };

  const handleReload = () => {
    if (!currentUser) return;
    setLoading(true);
    setGameUrl(null);
    setError(null);
    const launchGame = async () => {
      try {
        const { data, error: fnError } = await supabase.functions.invoke("game-launch", {
          body: { gameid: gameId, userid: currentUser.profileId },
        });
        if (fnError || !data?.url) {
          setError("Game launch failed.");
          return;
        }
        setGameUrl(data.url);
      } catch {
        setError("Could not connect.");
      } finally {
        setLoading(false);
      }
    };
    launchGame();
  };

  // Show loading while auth is still initializing
  if (authLoading) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-background">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-background">
      {/* Top Bar - responsive sizing */}
      <div className="flex items-center justify-between bg-card border-b border-border px-2 sm:px-4 py-1.5 sm:py-2 shrink-0 safe-area-top">
        <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
          <span className="text-xs sm:text-sm">🎮</span>
          <h1 className="text-[11px] sm:text-xs md:text-sm font-bold text-foreground truncate max-w-[120px] sm:max-w-[200px] md:max-w-none">{gameName}</h1>
          {!loading && !error && (
            <span className="shrink-0 rounded bg-live/20 px-1 sm:px-1.5 py-0.5 text-[8px] sm:text-[9px] font-bold text-live">LIVE</span>
          )}
        </div>
        <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
          <button onClick={handleReload} className="rounded p-1 sm:p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground transition-colors" title="Reload">
            <RotateCcw className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
          </button>
          <button onClick={handleFullscreen} className="hidden sm:block rounded p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground transition-colors" title="Fullscreen">
            {isFullscreen ? <Minimize2 className="h-3.5 w-3.5" /> : <Maximize2 className="h-3.5 w-3.5" />}
          </button>
          <button onClick={handleClose} className="rounded p-1 sm:p-1.5 text-destructive hover:bg-destructive/10 transition-colors" title="Close">
            <X className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
          </button>
        </div>
      </div>

      {/* Game Content - fills remaining space */}
      <div className="flex-1 relative overflow-hidden">
        {loading && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 sm:gap-3 bg-background">
            <Loader2 className="h-6 w-6 sm:h-8 sm:w-8 animate-spin text-primary" />
            <p className="text-xs sm:text-sm font-medium text-muted-foreground px-4 text-center">Loading {gameName}...</p>
          </div>
        )}

        {error && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 sm:gap-3 bg-background px-4">
            <WifiOff className="h-8 w-8 sm:h-10 sm:w-10 text-muted-foreground" />
            <p className="text-xs sm:text-sm font-medium text-foreground text-center">{error}</p>
            <div className="flex gap-2">
              {isLoggedIn && (
                <button onClick={handleReload} className="rounded-md bg-primary px-3 sm:px-4 py-1.5 sm:py-2 text-[10px] sm:text-xs font-bold text-primary-foreground">
                  Try Again
                </button>
              )}
              <button onClick={handleClose} className="rounded-md bg-muted px-3 sm:px-4 py-1.5 sm:py-2 text-[10px] sm:text-xs font-bold text-foreground border border-border">
                Go Back
              </button>
            </div>
          </div>
        )}

        {gameUrl && !error && (
          <iframe
            src={gameUrl}
            className="w-full h-full border-0"
            allow="autoplay; fullscreen; encrypted-media"
            allowFullScreen
            sandbox="allow-scripts allow-same-origin allow-popups allow-forms allow-modals"
            title={gameName}
            style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }}
          />
        )}
      </div>
    </div>
  );
};

export default GamePlayer;
