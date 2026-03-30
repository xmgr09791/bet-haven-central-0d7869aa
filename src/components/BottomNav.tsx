import { Link, useLocation } from "react-router-dom";
import { Home, Zap, Gamepad2, User, MessageCircle } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useAuth } from "@/contexts/AuthContext";

const navItems = [
  { icon: Home, labelKey: "nav.home", to: "/" },
  { icon: Zap, labelKey: "nav.inplay", to: "/inplay" },
  { icon: Gamepad2, labelKey: "nav.casino", to: "/casino" },
  { icon: MessageCircle, labelKey: "nav.support", to: "/support", authRequired: true },
  { icon: User, labelKey: "nav.account", to: "/account" },
];

export function BottomNav() {
  const location = useLocation();
  const { t } = useTranslation();
  const { isLoggedIn } = useAuth();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-border bg-card md:hidden">
      <div className="flex items-center justify-around py-1">
        {navItems
          .filter(item => !item.authRequired || isLoggedIn)
          .map((item) => {
          const isActive = location.pathname === item.to;
          return (
            <Link
              key={item.labelKey}
              to={item.to}
              className={`flex flex-col items-center gap-0.5 px-3 py-1 rounded transition-colors ${
                isActive ? "text-primary" : "text-muted-foreground"
              }`}
            >
              <item.icon className="h-4 w-4" />
              <span className="text-[9px] font-medium">{t(item.labelKey)}</span>
            </Link>
          );
        })}
      </div>
      <div className="border-t border-border/50 py-1 text-center">
        <span className="text-[8px] text-muted-foreground">© 2026 Veltrix Dev</span>
      </div>
    </nav>
  );
}
