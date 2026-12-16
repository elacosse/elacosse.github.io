import typography from '@tailwindcss/typography';

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#111111',
          primary: '#18181b',
          secondary: '#3f3f46',
          muted: '#71717a',
          faint: '#a1a1aa',
        },
        paper: {
          DEFAULT: '#FFFFFF',
          subtle: '#fafaf9',
          card: '#f5f5f4',
          hover: '#f4f4f5',
        },
        line: {
          DEFAULT: 'rgba(17, 17, 17, 0.09)',
          subtle: 'rgba(17, 17, 17, 0.05)',
          strong: 'rgba(17, 17, 17, 0.2)',
        },
        signal: {
          DEFAULT: '#0055ff',
          hover: '#0043cc',
        },
        blueprint: {
          DEFAULT: '#0055ff',
          subtle: 'rgba(0, 85, 255, 0.06)',
          border: 'rgba(0, 85, 255, 0.2)',
        },
      },
      fontFamily: {
        sans: ['"Google Sans Flex"', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'sans-serif'],
        serif: ['"Roboto Serif"', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      typography: {
        DEFAULT: {
          css: {
            maxWidth: '72ch',
            color: '#18181b',
            fontFamily: '"Roboto Serif", Georgia, serif',
            lineHeight: '1.75',
            fontSize: '1.0625rem',
            p: {
              marginTop: '1.25em',
              marginBottom: '1.25em',
            },
            h1: {
              fontFamily: '"Google Sans Flex", -apple-system, sans-serif',
              fontWeight: '500',
              letterSpacing: '-0.025em',
            },
            h2: {
              fontFamily: '"Google Sans Flex", -apple-system, sans-serif',
              fontWeight: '500',
              letterSpacing: '-0.02em',
              marginTop: '2.2em',
              marginBottom: '0.75em',
              paddingTop: '0.75em',
              borderTop: '1px solid rgba(17, 17, 17, 0.08)',
            },
            h3: {
              fontFamily: '"Google Sans Flex", -apple-system, sans-serif',
              fontWeight: '500',
              marginTop: '1.5em',
              marginBottom: '0.5em',
            },
            blockquote: {
              fontStyle: 'normal',
              fontWeight: '400',
              borderLeftColor: '#0055ff',
              borderLeftWidth: '2px',
              paddingLeft: '1.25em',
              color: '#3f3f46',
            },
            code: {
              fontFamily: '"JetBrains Mono", ui-monospace, monospace',
              fontWeight: '400',
              fontSize: '0.875em',
              padding: '0.15em 0.35em',
              borderRadius: '0.25rem',
              backgroundColor: '#f0f5ff',
              color: '#0044cc',
            },
            'code::before': { content: '""' },
            'code::after': { content: '""' },
          },
        },
      },
    },
  },
  plugins: [typography],
};
