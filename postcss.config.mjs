import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

// Tailwind resolves imports and scans sources from `base`.
// Locally the folder name contains a space, which can confuse the default (process.cwd()),
// so prefer this config file's folder — but only if it really is the project root.
const configDir = path.dirname(fileURLToPath(import.meta.url))
const base = fs.existsSync(path.join(configDir, 'package.json')) ? configDir : process.cwd()

/** @type {import('postcss-load-config').Config} */
const config = {
  plugins: {
    '@tailwindcss/postcss': { base },
  },
}

export default config
