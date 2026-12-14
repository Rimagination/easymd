import type { Plugin } from 'vite'
import process from 'node:process'

export function fixNitroInlineDynamicImports(): Plugin {
  return {
    name: 'fix-nitro-inline-dynamic-imports',
    enforce: 'post',
    configResolved(config) {
      const nitroEnv = config.environments?.nitro
      if (!nitroEnv?.build?.rollupOptions?.output)
        return

      const output = nitroEnv.build.rollupOptions.output
      // Let Rollup order CommonJS initializers across package boundaries on Vercel.
      const vercel = process.env.VERCEL === '1' || process.env.NITRO_PRESET === 'vercel'
      if (!Array.isArray(output) && (output.inlineDynamicImports || vercel)) {
        delete output.manualChunks
      }
    },
  }
}
