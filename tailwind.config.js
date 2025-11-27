/** @type {import('tailwindcss').Config} */
export default {
  content: ["./**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        border: "var(--border)",
        "border-hover": "var(--border-hover)",
        input: "var(--input)",
        "input-background": "var(--input-background)",
        "input-border": "var(--input-border)",
        "input-focus": "var(--input-focus)",
        ring: "var(--ring)",
        "ring-offset": "var(--ring-offset)",
        background: "var(--background)",
        foreground: "var(--foreground)",
        primary: {
          DEFAULT: "var(--primary)",
          foreground: "var(--primary-foreground)",
          hover: "var(--primary-hover)",
          light: "var(--primary-light)",
        },
        secondary: {
          DEFAULT: "var(--secondary)",
          foreground: "var(--secondary-foreground)",
          hover: "var(--secondary-hover)",
        },
        destructive: {
          DEFAULT: "var(--destructive)",
          foreground: "var(--destructive-foreground)",
          light: "var(--destructive-light)",
        },
        muted: {
          DEFAULT: "var(--muted)",
          foreground: "var(--muted-foreground)",
          light: "var(--muted-light)",
        },
        accent: {
          DEFAULT: "var(--accent)",
          foreground: "var(--accent-foreground)",
          hover: "var(--accent-hover)",
        },
        success: {
          DEFAULT: "var(--success)",
          foreground: "var(--success-foreground)",
          light: "var(--success-light)",
        },
        popover: {
          DEFAULT: "var(--popover)",
          foreground: "var(--popover-foreground)",
        },
        card: {
          DEFAULT: "var(--card)",
          foreground: "var(--card-foreground)",
        },
        // Palette colors for direct use
        taupe: "var(--taupe)",
        "soft-blush": "var(--soft-blush)",
        "peach-fuzz": "var(--peach-fuzz)",
        "tropical-teal": "var(--tropical-teal)",
        "icy-aqua": "var(--icy-aqua)",
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
        xl: "calc(var(--radius) + 4px)",
      },
      boxShadow: {
        soft: "0 2px 8px rgba(176, 158, 153, 0.08), 0 1px 3px rgba(176, 158, 153, 0.05)",
        "soft-lg":
          "0 4px 16px rgba(176, 158, 153, 0.1), 0 2px 6px rgba(176, 158, 153, 0.06)",
      },
      transitionTimingFunction: {
        smooth: "cubic-bezier(0.4, 0, 0.2, 1)",
      },
    },
  },
  plugins: [],
};
