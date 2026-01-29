import type { Config } from 'tailwindcss';

const config: Config = {
    darkMode: ['class'],
    content: [
        './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
        './src/components/**/*.{js,ts,jsx,tsx,mdx}',
        './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    ],
    theme: {
        extend: {
            colors: {
                primary: {
                    900: '#312e81',
                    700: '#4f46e5',
                    500: '#6366f1',
                    400: '#818cf8',
                    300: '#a5b4fc',
                },
                secondary: {
                    600: '#0891b2',
                    500: '#06b6d4',
                    400: '#22d3ee',
                },
                success: '#10b981',
                warning: '#f59e0b',
                error: '#ef4444',
                info: '#3b82f6',
                border: '#334155', // gray-700
                gray: {
                    900: '#0f172a',
                    800: '#1e293b',
                    700: '#334155',
                    600: '#475569',
                    500: '#64748b',
                    400: '#94a3b8',
                    300: '#cbd5e1',
                    200: '#e2e8f0',
                    100: '#f1f5f9',
                },
            },
            fontFamily: {
                sans: ['var(--font-inter)', 'Inter', 'system-ui', 'sans-serif'],
            },
            borderRadius: {
                lg: 'var(--radius-lg)',
                md: 'var(--radius-md)',
                sm: 'var(--radius-sm)',
            },
            boxShadow: {
                glow: 'var(--shadow-glow)',
            },
            backdropBlur: {
                glass: 'var(--glass-blur)',
            },
        },
    },
    plugins: [],
};

export default config;
