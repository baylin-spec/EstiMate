@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');
@import "tailwindcss";

@theme {
  --font-sans: "Inter", ui-sans-serif, system-ui, sans-serif;
  
  --color-charcoal-900: #121212;
  --color-charcoal-800: #1A1A1A;
  --color-charcoal-700: #2A2A2A;
  
  --color-brand-orange: #FF5A1F;
  --color-brand-orange-hover: #E04D1A;
  
  --color-text-offwhite: #F2F2F2;
  --color-text-muted: #B8B8B8;
}

body {
  background-color: var(--color-charcoal-900);
  color: var(--color-text-offwhite);
  font-family: var(--font-sans);
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

html {
  scroll-behavior: smooth;
}
