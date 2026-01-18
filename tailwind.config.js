/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            fontFamily: {
                // Oswald for MERUB / TITLES
                sans: ['"Oswald"', 'sans-serif'],
                // Bodoni Moda for KHAN / ITALICS (Sharper, more expensive look)
                serif: ['"Bodoni Moda"', 'serif'],

                goudy: ['"Sorts Mill Goudy"', 'serif'],
            },
        },
    },
    plugins: [],
}