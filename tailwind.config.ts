import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#0A0A0A',
        surface: '#161616',
        'surface-2': '#1E1E1E',
        border: '#262626',
        'border-strong': '#383838',
        text: '#EDEDED',
        muted: '#8A8A8A',
        faint: '#5A5A5A',
        accent: '#FFFFFF',
        'on-accent': '#0A0A0A',
      },
      fontFamily: {
        sans: [
          'system-ui',
          '-apple-system',
          'BlinkMacSystemFont',
          '"Segoe UI"',
          'Roboto',
          'sans-serif',
        ],
        mono: [
          'ui-monospace',
          'SFMono-Regular',
          '"SF Mono"',
          'Menlo',
          'Consolas',
          '"Liberation Mono"',
          'monospace',
        ],
      },
    },
  },
  plugins: [],
};

export default config;
