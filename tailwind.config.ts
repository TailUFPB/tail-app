import type { Config } from "tailwindcss";
import animate from "tailwindcss-animate";

const color = (name: string) => "rgb(var(--" + name + ") / <alpha-value>)";
const onSurface = color("foreground");
const onSolid = color("background");
const elevated = { DEFAULT: color("surface"), foreground: onSurface };
const subtle = { DEFAULT: color("surface-hover"), foreground: onSurface };

export default {
  darkMode: "class",
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    colors: {
      current: "currentColor",
      inherit: "inherit",
      transparent: "transparent",
      background: onSolid,
      foreground: onSurface,
      surface: { DEFAULT: color("surface"), hover: color("surface-hover") },
      primary: { DEFAULT: color("primary"), foreground: onSolid },
      secondary: subtle,
      accent: subtle,
      muted: { DEFAULT: subtle.DEFAULT, foreground: color("muted-foreground") },
      card: elevated,
      popover: elevated,
      border: { DEFAULT: color("border"), strong: color("border-strong") },
      input: color("border-strong"),
      ring: color("primary"),
      success: color("success"),
      warning: color("warning"),
      destructive: { DEFAULT: color("destructive"), foreground: onSolid },
      info: color("primary"),
      overlay: color("overlay"),
    },
    borderRadius: {
      none: "0",
      sm: "var(--radius-sm)",
      DEFAULT: "var(--radius-md)",
      md: "var(--radius-md)",
      lg: "var(--radius-lg)",
      xl: "var(--radius-xl)",
      full: "9999px",
    },
    boxShadow: {
      none: "none",
      popover: "var(--shadow-popover)",
      dialog: "var(--shadow-dialog)",
    },
    transitionDuration: {
      DEFAULT: "var(--motion-fast)",
      fast: "var(--motion-fast)",
      base: "var(--motion-base)",
      slow: "var(--motion-slow)",
    },
    extend: {
      opacity: { disabled: "var(--disabled)" },
      spacing: {
        "control-sm": "var(--control-sm)",
        control: "var(--control)",
        "control-lg": "var(--control-lg)",
      },
      maxWidth: { site: "var(--container)", reading: "var(--reading)" },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
      animation: {
        "accordion-down": "accordion-down var(--motion-base) ease-out",
        "accordion-up": "accordion-up var(--motion-base) ease-out",
      },
      backgroundImage: { "tail-day-2025": "url('/images/tail-day2025.jpeg')" },
    },
  },
  plugins: [animate],
} satisfies Config;
