import type { Config } from 'tailwindcss'
const config: Config = { content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'], theme: { extend: { colors: { cobalt: '#245BDB', electric: '#4C83FF', ink: '#07090E' }, fontFamily: { mono: ['var(--font-mono)'] } } }, plugins: [] }
export default config
