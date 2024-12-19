/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{vue,js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            boxShadow: {
                custom: '10px 20px 40px 0px #2940461A',
            },
        },
    },
    plugins: [],
}
