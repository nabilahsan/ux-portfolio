import Image from "next/image";
import Link from "next/link";

import { footerLinks, site } from "@/lib/content";

export function SiteFooter() {
  return (
    <footer className="border-t bg-muted/30">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 md:grid-cols-[1fr_2fr]">
          <div>
            <Image
              src={site.logo.green}
              alt="Nabil Ahsan logo"
              width={140}
              height={32}
              className="h-7 w-auto"
            />
            <p className="mt-3 text-sm text-muted-foreground">{site.location}</p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2">
            <nav className="flex flex-col gap-2">
              {footerLinks.main.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
            <nav className="flex flex-col gap-2">
              {footerLinks.extra.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  {...("external" in link && link.external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      </div>
    </footer>
  );
}
