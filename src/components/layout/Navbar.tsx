import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";

import { DocRevLogo } from "@/components/brand/DocRevLogo";
import { Button } from "@/components/ui/button";
import { primaryNavigation } from "@/mocks/navigation";

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border/80 bg-background/90 backdrop-blur-xl">
      <div className="page-shell flex h-[4.25rem] items-center justify-between gap-4">
        <Link aria-label="DocRev home" to="/" onClick={closeMenu}>
          <DocRevLogo />
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-7 md:flex">
          {primaryNavigation.map((item) => (
            <Link key={item.href} className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground" to={item.href}>
              {item.label}
              {item.badge && (
                <span className="rounded-full bg-secondary px-1.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wide text-secondary-foreground">
                  {item.badge}
                </span>
              )}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <Button asChild size="sm" variant="ghost">
            <Link to="/auth/login">Log in</Link>
          </Button>
          <Button asChild size="sm">
            <Link to="/auth/signup">Create account</Link>
          </Button>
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
              {primaryNavigation.map((item) => (
                <Link
                  key={item.href}
                  className="flex items-center justify-between rounded-lg px-3 py-3 text-sm font-bold hover:bg-muted"
                  to={item.href}
                  onClick={closeMenu}
                >
                  {item.label}
                  {item.badge && <span className="text-xs text-secondary-foreground">{item.badge}</span>}
                </Link>
              ))}
              <div className="mt-3 grid grid-cols-2 gap-3 border-t border-border pt-4">
                <Button asChild onClick={closeMenu} variant="outline">
                  <Link to="/auth/login">Log in</Link>
                </Button>
                <Button asChild onClick={closeMenu}>
                  <Link to="/auth/signup">Create account</Link>
                </Button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
