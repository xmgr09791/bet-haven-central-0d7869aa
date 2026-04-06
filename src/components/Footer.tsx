import { Link } from "react-router-dom";
import { useSiteSettings } from "@/hooks/useSiteSettings";

export function Footer() {
  const { settings } = useSiteSettings();
  const siteName = settings.site_name || "Anna Play 365";

  return (
    <footer className="hidden md:block border-t border-border/50 bg-navbar py-6">
      <div className="px-6 max-w-4xl mx-auto space-y-3">
        <div className="text-center">
          <span className="font-display text-sm font-bold text-primary tracking-wider">{siteName}</span>
        </div>
        <div className="flex items-center justify-center gap-4 text-[10px]">
          <Link to="/rules" className="text-muted-foreground hover:text-primary transition-colors">Rules</Link>
          <Link to="/support" className="text-muted-foreground hover:text-primary transition-colors">Support</Link>
          <Link to="/casino" className="text-muted-foreground hover:text-primary transition-colors">Casino</Link>
          <Link to="/inplay" className="text-muted-foreground hover:text-primary transition-colors">In-Play</Link>
        </div>
        <div className="text-center text-[10px] text-muted-foreground leading-relaxed">
          © 2026 {siteName}. All rights reserved. This is a premium betting exchange platform.
        </div>
      </div>
    </footer>
  );
}
