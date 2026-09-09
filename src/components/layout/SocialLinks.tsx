import { Instagram, Linkedin, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const OFFICIAL_CONTACT_LINKS = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/tailufpb/",
    icon: Instagram,
    external: true,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/tailufpb",
    icon: Linkedin,
    external: true,
  },
  {
    label: "Email",
    href: "mailto:tail.ufpb@gmail.com",
    icon: Mail,
    external: false,
  },
];

type SocialLinksProps = {
  showLabels?: boolean;
  className?: string;
};

export default function SocialLinks({
  showLabels = false,
  className,
}: SocialLinksProps) {
  return (
    <div className={cn("flex items-center justify-center gap-2", className)}>
      {OFFICIAL_CONTACT_LINKS.map(({ label, href, icon: Icon, external }) => (
        <Button
          key={label}
          variant="outline"
          size={showLabels ? "sm" : "icon"}
          className={cn(
            "rounded border-primary text-primary hover:bg-primary-hover hover:text-secondary",
            showLabels ? "text-xs" : "h-9 w-9",
          )}
          asChild
        >
          <a
            href={href}
            target={external ? "_blank" : undefined}
            rel={external ? "noopener noreferrer" : undefined}
            aria-label={label}
            title={label}
          >
            <Icon
              size={16}
              className={showLabels ? "mr-1.5" : undefined}
            />
            {showLabels && label}
          </a>
        </Button>
      ))}
    </div>
  );
}
