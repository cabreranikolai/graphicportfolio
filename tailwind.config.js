/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            fontFamily: {
                sans: ['Inter', 'system-ui', 'sans-serif'],
                display: ['Playfair Display', 'serif'],
                mono: ['JetBrains Mono', 'monospace'],
            },
            colors: {
                primary: {
                    50: '#f5f7fa',
                    100: '#eaeef4',
                    200: '#d0dae7',
                    300: '#a7bcd3',
                    400: '#7798ba',
                    500: '#5578a3',
                    600: '#415f89',
                    700: '#364d6f',
                    800: '#2f425d',
                    900: '#2b394f',
                },
            },
            spacing: {
                '18': '4.5rem',
                '88': '22rem',
                '112': '28rem',
                '128': '32rem',
            },
        },
    },
    plugins: [],
}
