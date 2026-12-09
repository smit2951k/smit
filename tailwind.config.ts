const config = {
  theme: {
    extend: {
      colors: {
        bg: "var(--bg)",
        "bg-card": "var(--bg-card)",
        "bg-card-subtle": "var(--bg-card-subtle)",
        text: "var(--text)",
        "text-muted": "var(--text-muted)",
        accent: "var(--accent)",
        border: "var(--border)",
      },
      fontFamily: {
        display: ["Anton", "sans-serif"],
        heading: ["Archivo Variable", "Archivo", "sans-serif"],
        body: ["Archivo Variable", "Archivo", "sans-serif"],
        meta: ["Space Mono", "monospace"],
        handwritten: ["Caveat", "cursive"],
      },
    },
  },
};
export default config;
