/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                neon: {
                    blue: '#4deeea',
                    purple: '#a600ff', // Fixed: Real Neon Purple
                    pink: '#f000ff',
                    yellow: '#ffe700',
                },
                dark: {
                    bg: '#0F172A',
                    card: '#1E293B',
                }
            },
            fontFamily: {
                gaming: ['"Orbitron"', 'sans-serif'], // We might need to import this font
            }
        },
    },
    plugins: [],
}
