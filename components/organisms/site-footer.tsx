import Link from "next/link";
import { Mail, Phone, Linkedin } from "lucide-react";
import { NAV_LINKS } from "@/constants/navigation";
import { BRAND_NAME, CONTACT_EMAIL, CONTACT_LINKEDIN, CONTACT_PHONE } from "@/constants";

export function SiteFooter() {
  return (
    <footer className="mt-12 border-t bg-background">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-10 lg:px-6">
        <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
          <div className="space-y-2">
            <p className="text-lg font-semibold text-foreground">{BRAND_NAME}</p>
            <p className="max-w-md text-sm text-muted-foreground">
              Transparent, great-tasting formulas ready to support any goal.
            </p>
          </div>
          <div className="flex flex-col gap-3">
            <p className="text-sm font-semibold text-foreground">Links</p>
            <div className="flex flex-col gap-2 text-sm text-muted-foreground">
              {NAV_LINKS.map((link) => (
                <Link key={link.href} href={link.href} className="hover:text-foreground">
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-3">
            <p className="text-sm font-semibold text-foreground">Contact</p>
            <div className="flex flex-col gap-2 text-sm text-muted-foreground">
              <a href={`mailto:${CONTACT_EMAIL}`} className="flex items-center gap-2 hover:text-foreground">
                <Mail className="h-4 w-4" />
                {CONTACT_EMAIL}
              </a>
              <a
                href={`https://wa.me/${CONTACT_PHONE.replace(/\D/g, "")}`}
                className="flex items-center gap-2 hover:text-foreground"
              >
                <Phone className="h-4 w-4" />
                {CONTACT_PHONE}
              </a>
              <a href={CONTACT_LINKEDIN} target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-foreground">
                <Linkedin className="h-4 w-4" />
                LinkedIn
              </a>
            </div>
          </div>
        </div>
        <div className="text-xs text-muted-foreground">
          © {new Date().getFullYear()} {BRAND_NAME}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
