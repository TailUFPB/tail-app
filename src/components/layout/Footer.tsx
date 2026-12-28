"use client";

import { navigation } from "@/components/layout/navigation";
import Link from "next/link";
import MainContainer from "@/components/comp/MainContainer";
import { useT } from "@/providers/LanguageProvider";

export const OFFICIAL_CONTACT_LINKS = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/tailufpb/",
    external: true,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/tailufpb",
    external: true,
  },
  {
    label: "tail.ufpb@gmail.com",
    href: "mailto:tail.ufpb@gmail.com",
    external: false,
  },
];

const COLUMN_LABEL = "mb-3 type-eyebrow text-muted-foreground";
const COLUMN_LINK =
  "type-small text-muted-foreground transition-colors hover:text-primary";

const Footer = () => {
  const t = useT();

  const siteLinks = [
    ...navigation(t),
    { href: "/notebooks", label: t.nav.notebooks },
    { href: "/selection", label: t.nav.selection },
  ];
  return (
    <footer className="w-full border-t pb-[calc(4rem+env(safe-area-inset-bottom))] sm:pb-0">
      <MainContainer className="flex flex-wrap items-start justify-between gap-8 py-12">
        <div className="min-w-0 max-w-sm">
          <p className="type-h6">{t.footer.brand}</p>
          <p className="mt-2 type-subtext">{t.footer.tagline}</p>
        </div>

        <div className="flex flex-wrap gap-8 md:gap-12">
          <div>
            <p className={COLUMN_LABEL}>{t.footer.site}</p>
            <div className="grid gap-3">
              {siteLinks.map((link) => (
                <Link key={link.href} href={link.href} className={COLUMN_LINK}>
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <p className={COLUMN_LABEL}>{t.footer.contact}</p>
            <div className="grid gap-3">
              {OFFICIAL_CONTACT_LINKS.map(({ label, href, external }) => (
                <a
                  key={label}
                  href={href}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noopener noreferrer" : undefined}
                  className={COLUMN_LINK}
                >
                  {label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </MainContainer>

      <MainContainer className="pb-8">
        <p className="type-helper">
          © {new Date().getFullYear()} TAIL. {t.footer.rights}
        </p>
      </MainContainer>
    </footer>
  );
};

export default Footer;
