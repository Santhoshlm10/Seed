import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import { cpSync } from 'node:fs'
import { resolve } from 'node:path'

// Copies the extension-only files (manifest, background/content scripts, icons)
// into the build output. Used only for the extension build.
function copyExtensionFiles(outDir: string): Plugin {
  return {
    name: 'copy-extension-files',
    apply: 'build',
    closeBundle() {
      cpSync(resolve(__dirname, 'extension'), resolve(__dirname, outDir), { recursive: true })
    },
  }
}

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const isExtension = mode === 'extension'
  const outDir = isExtension ? 'dist-extension' : 'dist'
  return {
    plugins: [react(), ...(isExtension ? [copyExtensionFiles(outDir)] : [])],
    build: { outDir },
  }
})
