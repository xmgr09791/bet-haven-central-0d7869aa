import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Search, Menu, X, Moon, Sun, LogOut, User, Shield, ChevronDown, MessageCircle } from "lucide-react";
import { useTheme } from "@/contexts/ThemeContext";
import { useAuth, ROLE_LABELS } from "@/contexts/AuthContext";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { useTranslation } from "react-i18next";
import { useSiteSettings } from "@/hooks/useSiteSettings";
import defaultLogo from "@/assets/logo-veltrix.png";
import { ApkInstallBanner } from "@/components/ApkInstallBanner";

const ROLE_COLORS: Record<string, string> = {
  admin: "bg-primary text-primary-foreground",
  super_stockist: "bg-[hsl(var(--highlight)/.15)] text-[hsl(var(--highlight))]",
  stockist: "bg-primary/12 text-primary",
  master: "bg-[hsl(var(--back)/.15)] text-[hsl(var(--back))]",
  agent: "bg-[hsl(var(--live)/.15)] text-[hsl(var(--live))]",
  sub_agent: "bg-secondary text-muted-foreground",
  user: "bg-secondary text-muted-foreground",
};

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const { theme, toggleTheme, adminDarkModeEnabled } = useTheme();
  const { currentUser, isLoggedIn, logout, canAccessAdmin, canAccessAgent } = useAuth();
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { settings } = useSiteSettings();
  const siteName = settings.site_name || "Veltrix Dev";
  const logoUrl = settings.site_logo_url || defaultLogo;

  const handleLogout = async () => {
    await logout();
    setUserMenuOpen(false);
    navigate("/");
  };

  return (
    <>
    <nav className="sticky top-0 z-50 bg-navbar border-b border-border shadow-sm">
      <div className="flex h-12 items-center justify-between px-4">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-1.5 shrink-0">
          <img src={logoUrl} alt={siteName} className="h-8 w-8 rounded object-contain" />
          <span className="font-display text-sm font-bold tracking-wider text-foreground hidden sm:block">
            {siteName}
          </span>
        </Link>

        {/* Desktop nav items */}
        <div className="hidden md:flex items-center gap-2 ml-4">
          <Link to="/" className="flex items-center gap-1 px-2 py-1 text-xs font-medium text-foreground hover:text-primary">
            {t("nav.home")}
          </Link>
          <Link to="/inplay" className="flex items-center gap-1 px-2 py-1 text-xs font-medium text-foreground hover:text-primary">
            {t("nav.inplay")}
          </Link>
          {isLoggedIn && (
            <Link to="/support" className="flex items-center gap-1 px-2 py-1 text-xs font-medium text-foreground hover:text-primary">
              <MessageCircle className="h-3 w-3" /> {t("nav.support")}
            </Link>
          )}
          {isLoggedIn && canAccessAgent() && (
            <Link to="/agent" className="flex items-center gap-1 px-2 py-1 text-xs font-medium text-foreground hover:text-primary">
              {t("nav.agentPanel")}
            </Link>
          )}
          {isLoggedIn && canAccessAdmin() && (
            <Link to="/admin" className="flex items-center gap-1 px-2 py-1 text-xs font-medium text-foreground hover:text-primary">
              {t("nav.adminPanel")}
            </Link>
          )}
        </div>

        {/* Search bar */}
        <div className="hidden md:flex items-center flex-1 max-w-sm mx-4">
          <div className="relative w-full">
            <input
              type="text"
              placeholder="Search Events"
              className="w-full h-8 rounded border border-border bg-surface pl-3 pr-8 text-xs text-foreground placeholder:text-muted-foreground outline-none focus:border-primary"
            />
            <Search className="absolute right-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
          </div>
        </div>

        {/* Right side */}
        <div className="flex items-center gap-2">
          <LanguageSwitcher compact />
          {adminDarkModeEnabled && (
            <button
              onClick={toggleTheme}
              className="rounded-md p-1.5 text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
              title={theme === "dark" ? "Light Mode" : "Dark Mode"}
            >
              {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          )}
          <Link
            to="/rules"
            className="hidden sm:block rounded border border-live px-3 py-1 text-[11px] font-bold text-live hover:bg-live hover:text-primary-foreground transition-colors"
          >
            {t("nav.rules")}
          </Link>

          {isLoggedIn && currentUser ? (
            <div className="relative">
              <button
                onClick={() => setUserMenuOpen(!userMenuOpen)}
                className="flex items-center gap-1.5 rounded-md bg-surface px-2.5 py-1.5 hover:bg-surface-hover transition-colors"
              >
                <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary text-primary-foreground">
                  <User className="h-3 w-3" />
                </div>
                <div className="hidden sm:block text-left">
                  <p className="text-[11px] font-semibold text-foreground leading-none">{currentUser.name.split(" ")[0]}</p>
                  <span className={`inline-block mt-0.5 rounded px-1 py-0.5 text-[8px] font-bold uppercase ${ROLE_COLORS[currentUser.role] || "bg-secondary text-muted-foreground"}`}>
                    {ROLE_LABELS[currentUser.role]}
                  </span>
                </div>
                <ChevronDown className="h-3 w-3 text-muted-foreground" />
              </button>

              {userMenuOpen && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setUserMenuOpen(false)} />
                  <div className="absolute right-0 top-full mt-1 z-50 w-48 rounded-lg border border-border bg-card shadow-lg overflow-hidden">
                    <div className="p-3 border-b border-border">
                      <p className="text-xs font-semibold text-foreground">{currentUser.name}</p>
                      <p className="text-[10px] text-muted-foreground">{currentUser.email || currentUser.phone}</p>
                      <span className={`inline-block mt-1 rounded px-1.5 py-0.5 text-[9px] font-bold uppercase ${ROLE_COLORS[currentUser.role]}`}>
                        {ROLE_LABELS[currentUser.role]}
                      </span>
                    </div>
                    <div className="py-1">
                      <Link
                        to="/account"
                        onClick={() => setUserMenuOpen(false)}
                        className="flex items-center gap-2 px-3 py-2 text-xs text-foreground hover:bg-surface transition-colors"
                      >
                        <User className="h-3.5 w-3.5" /> My Account
                      </Link>
                      {canAccessAgent() && (
                        <Link
                          to="/agent"
                          onClick={() => setUserMenuOpen(false)}
                          className="flex items-center gap-2 px-3 py-2 text-xs text-foreground hover:bg-surface transition-colors"
                        >
                          <Shield className="h-3.5 w-3.5" /> Agent Panel
                        </Link>
                      )}
                      {canAccessAdmin() && (
                        <Link
                          to="/admin"
                          onClick={() => setUserMenuOpen(false)}
                          className="flex items-center gap-2 px-3 py-2 text-xs text-foreground hover:bg-surface transition-colors"
                        >
                          <Shield className="h-3.5 w-3.5" /> Admin Panel
                        </Link>
                      )}
                      <button
                        onClick={handleLogout}
                        className="flex w-full items-center gap-2 px-3 py-2 text-xs text-destructive hover:bg-surface transition-colors"
                      >
                        <LogOut className="h-3.5 w-3.5" /> Logout
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>
          ) : (
            <>
              <Link to="/signup" className="rounded bg-signup px-3 py-1.5 text-[11px] font-bold text-primary-foreground hover:opacity-90 transition-opacity">
                {t("nav.signup")}
              </Link>
              <Link to="/login" className="rounded bg-login px-3 py-1.5 text-[11px] font-bold text-primary-foreground hover:opacity-90 transition-opacity">
                {t("nav.login")}
              </Link>
            </>
          )}

          <button
            className="md:hidden text-foreground ml-1"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="border-t border-border bg-navbar p-3 md:hidden">
          <div className="relative mb-3">
            <input
              type="text"
              placeholder="Search Events"
              className="w-full h-8 rounded border border-border bg-surface pl-3 pr-8 text-xs text-foreground placeholder:text-muted-foreground outline-none"
            />
            <Search className="absolute right-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
          </div>
          <div className="flex flex-col gap-1">
            <Link to="/" className="rounded px-3 py-2 text-sm font-medium text-foreground hover:bg-surface" onClick={() => setMobileOpen(false)}>Home</Link>
            <Link to="/inplay" className="rounded px-3 py-2 text-sm font-medium text-foreground hover:bg-surface" onClick={() => setMobileOpen(false)}>In-Play</Link>
            <Link to="/rules" className="rounded px-3 py-2 text-sm font-medium text-foreground hover:bg-surface" onClick={() => setMobileOpen(false)}>Rules</Link>
            {isLoggedIn && canAccessAgent() && (
              <Link to="/agent" className="rounded px-3 py-2 text-sm font-medium text-foreground hover:bg-surface" onClick={() => setMobileOpen(false)}>Agent Panel</Link>
            )}
            {isLoggedIn && canAccessAdmin() && (
              <Link to="/admin" className="rounded px-3 py-2 text-sm font-medium text-foreground hover:bg-surface" onClick={() => setMobileOpen(false)}>Admin Panel</Link>
            )}
            {isLoggedIn && (
              <button
                onClick={() => { handleLogout(); setMobileOpen(false); }}
                className="rounded px-3 py-2 text-sm font-medium text-destructive hover:bg-surface text-left"
              >
                Logout
              </button>
            )}
          </div>
        </div>
      )}
    </nav>
    <ApkInstallBanner />
    </>
  );
}
