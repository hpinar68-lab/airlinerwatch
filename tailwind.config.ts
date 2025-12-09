import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // AirlinerWatch Navy Theme
        primary: {
          DEFAULT: '#1a365d',
          light: '#234876',
        },
        accent: {
          DEFAULT: '#3b82f6',
          hover: '#2563eb',
          light: '#eff6ff',
        },
        surface: {
          DEFAULT: '#ffffff',
          secondary: '#f8f9fa',
          tertiary: '#f0f1f2',
        },
        border: {
          DEFAULT: '#e5e5e5',
          light: '#f0f0f0',
        },
        text: {
          primary: '#1a1a1a',
          secondary: '#666666',
          muted: '#999999',
        },
        source: {
          DEFAULT: '#228b22', // Forest green for source names
        },
      },
      fontFamily: {
        sans: ['Georgia', 'Times New Roman', 'serif'],
        headline: ['Georgia', 'Times New Roman', 'serif'],
        mono: ['SF Mono', 'Monaco', 'Consolas', 'monospace'],
      },
      fontSize: {
        'lead-title': ['1.375rem', { lineHeight: '1.35', fontWeight: '400' }],
        'story-title': ['0.9375rem', { lineHeight: '1.4', fontWeight: '400' }],
        'source': ['0.8125rem', { lineHeight: '1.4', fontWeight: '400' }],
        'timestamp': ['0.75rem', { lineHeight: '1.4', fontWeight: '400' }],
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
      },
      maxWidth: {
        'content': '980px',
      },
      boxShadow: {
        'subtle': '0 1px 3px rgba(0, 0, 0, 0.08)',
        'card': '0 2px 8px rgba(0, 0, 0, 0.06)',
      },
    },
  },
  plugins: [],
};

export default config;
