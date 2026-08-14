import { HeartHandshake } from "lucide-react";
import { Link } from "react-router-dom";

import { DocRevLogo } from "@/components/brand/DocRevLogo";
import { footerNavigation } from "@/mocks/navigation";

export function Footer() {
  return (
    <footer className="border-t border-border bg-muted">
      <div className="page-shell py-12 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_2fr] lg:gap-16">
          <div className="max-w-sm">
            <Link aria-label="DocRev home" to="/">
              <DocRevLogo />
            </Link>
            <p className="mt-4 text-sm leading-6 text-muted-foreground">
              Clear information and trusted patient perspectives for better healthcare decisions.
            </p>
            <p className="mt-5 inline-flex items-center gap-2 text-xs font-bold text-muted-foreground">
              <HeartHandshake aria-hidden="true" className="size-4 text-primary" />
              Care decisions, made clearer.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {footerNavigation.map((group) => (
              <section key={group.title}>
                <h2 className="text-xs font-extrabold uppercase tracking-[0.12em] text-subtle-foreground">{group.title}</h2>
                <ul className="mt-4 space-y-3">
                  {group.links.map((link) => {
                    const isInternal = link.href.startsWith("/");
                    return (
                      <li key={link.href}>
                        {isInternal ? (
                          <Link className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground" to={link.href}>
                            {link.label}
                          </Link>
                        ) : (
                          <a className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground" href={link.href}>
                            {link.label}
                          </a>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </section>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-border pt-6 text-xs text-subtle-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} DocRev. All rights reserved.</p>
          <p>Information on DocRev does not replace professional medical advice.</p>
        </div>
      </div>
    </footer>
  );
}
