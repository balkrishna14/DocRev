import { AnimatePresence, motion } from "framer-motion";
import { LayoutDashboard, LogOut, Menu, ShieldCheck, User, X } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";

import { DocRevLogo } from "@/components/brand/DocRevLogo";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/AuthContext";
import { useToast } from "@/components/ui/toast";

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const { user, logout } = useAuth();
  const { info } = useToast();
  const navigate = useNavigate();
  const userMenuRef = useRef<HTMLDivElement>(null);

  const closeMenu = () => setIsMenuOpen(false);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target as Node)) {
        setIsUserMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    logout();
    setIsUserMenuOpen(false);
    closeMenu();
    info("Signed out", "You have been safely signed out of your account.");
    navigate("/");
  };

  const navLinks = [
    { href: "/doctors", label: "Find doctors" },
    { href: "/ai-assistant", label: "AI Assistant", badge: "Smart Triage" },
    ...(user ? [{ href: "/dashboard", label: "Care Space" }] : []),
    ...(user?.role === "admin" ? [{ href: "/admin", label: "Admin Ops", badge: "Admin" }] : []),
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-border/80 bg-background/90 backdrop-blur-xl">
      <div className="page-shell flex h-[4.25rem] items-center justify-between gap-4">
        <Link aria-label="DocRev home" to="/" onClick={closeMenu}>
          <DocRevLogo />
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-7 md:flex">
          {navLinks.map((item) => (
            <Link
              key={item.href}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground"
              to={item.href}
            >
              {item.label}
              {item.badge && (
                <span className={`rounded-full px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wide ${
                  item.badge === "Admin"
                    ? "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300"
                    : "bg-secondary text-secondary-foreground"
                }`}>
                  {item.badge}
                </span>
              )}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          {user ? (
            <div className="relative" ref={userMenuRef}>
              <button
                onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                className="flex items-center gap-2.5 rounded-full border border-border bg-card p-1.5 pr-3 text-left transition hover:border-primary/50 hover:shadow-card focus:outline-none"
                aria-expanded={isUserMenuOpen}
                aria-haspopup="true"
              >
                <span className="grid size-8 place-items-center rounded-full bg-secondary text-xs font-extrabold text-secondary-foreground">
                  {user.initials || user.name[0]}
                </span>
                <div className="leading-tight">
                  <p className="max-w-28 truncate text-xs font-extrabold">{user.name}</p>
                  <p className="text-[10px] uppercase font-bold text-muted-foreground">{user.role}</p>
                </div>
              </button>

              <AnimatePresence>
                {isUserMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.12 } }}
                    className="absolute right-0 mt-2 w-56 rounded-2xl border border-border bg-card p-2 shadow-float"
                  >
                    <div className="border-b border-border px-3 py-2.5">
                      <p className="text-xs font-extrabold">{user.name}</p>
                      <p className="truncate text-xs text-muted-foreground">{user.email}</p>
                    </div>
                    <div className="py-1">
                      <Link
                        to="/dashboard"
                        onClick={() => setIsUserMenuOpen(false)}
                        className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-bold text-muted-foreground hover:bg-muted hover:text-foreground"
                      >
                        <LayoutDashboard className="size-4 text-primary" />
                        My Care Dashboard
                      </Link>
                      {user.role === "admin" && (
                        <Link
                          to="/admin"
                          onClick={() => setIsUserMenuOpen(false)}
                          className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-bold text-muted-foreground hover:bg-muted hover:text-foreground"
                        >
                          <ShieldCheck className="size-4 text-amber-600" />
                          Admin Workspace
                        </Link>
                      )}
                    </div>
                    <div className="border-t border-border pt-1">
                      <button
                        onClick={handleLogout}
                        className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-bold text-destructive hover:bg-red-50 dark:hover:bg-red-950/50"
                      >
                        <LogOut className="size-4" />
                        Sign out
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ) : (
            <>
              <Button asChild size="sm" variant="ghost">
                <Link to="/auth/login">Log in</Link>
              </Button>
              <Button asChild size="sm">
                <Link to="/auth/signup">Create account</Link>
              </Button>
            </>
          )}
        </div>

        <Button
          aria-controls="mobile-navigation"
          aria-expanded={isMenuOpen}
          aria-label={isMenuOpen ? "Close navigation" : "Open navigation"}
          className="md:hidden"
          onClick={() => setIsMenuOpen((isOpen) => !isOpen)}
          size="icon"
          variant="ghost"
        >
          {isMenuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </Button>
      </div>

      <AnimatePresence initial={false}>
        {isMenuOpen && (
          <motion.div
            animate={{ height: "auto", opacity: 1 }}
            className="overflow-hidden border-t border-border bg-background md:hidden"
            exit={{ height: 0, opacity: 0 }}
            id="mobile-navigation"
            initial={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
          >
            <nav aria-label="Mobile navigation" className="page-shell flex flex-col py-4">
              {navLinks.map((item) => (
                <Link
                  key={item.href}
                  className="flex items-center justify-between rounded-lg px-3 py-3 text-sm font-bold hover:bg-muted"
                  to={item.href}
                  onClick={closeMenu}
                >
                  {item.label}
                  {item.badge && (
                    <span className="text-xs font-extrabold text-secondary-foreground">{item.badge}</span>
                  )}
                </Link>
              ))}

              <div className="mt-3 border-t border-border pt-4">
                {user ? (
                  <div className="space-y-2">
                    <div className="flex items-center gap-3 px-3 py-2">
                      <span className="grid size-9 place-items-center rounded-xl bg-secondary text-xs font-extrabold text-secondary-foreground">
                        {user.initials || user.name[0]}
                      </span>
                      <div>
                        <p className="text-sm font-extrabold">{user.name}</p>
                        <p className="text-xs text-muted-foreground">{user.email}</p>
                      </div>
                    </div>
                    <Button onClick={handleLogout} variant="outline" className="w-full text-destructive">
                      <LogOut className="size-4 mr-2" />
                      Sign out
                    </Button>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 gap-3">
                    <Button asChild onClick={closeMenu} variant="outline">
                      <Link to="/auth/login">Log in</Link>
                    </Button>
                    <Button asChild onClick={closeMenu}>
                      <Link to="/auth/signup">Create account</Link>
                    </Button>
                  </div>
                )}
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
