import { Home, FolderOpen, GraduationCap, Users, BookOpen } from "lucide-react";
import type { Dictionary } from "@/common/i18n/dictionaries";

export function navigation(t: Dictionary) {
  return [
    { href: "/", label: t.nav.home, icon: Home },
    { href: "/projects", label: t.nav.projects, icon: FolderOpen },
    { href: "/notebooks", label: t.nav.notebooks, icon: GraduationCap },
    { href: "/team", label: t.nav.team, icon: Users },
    { href: "/blog", label: "HEAD", icon: BookOpen },
  ];
}
