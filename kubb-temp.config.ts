
import { defineConfig } from '@kubb/core'
import { pluginOas } from '@kubb/plugin-oas'
import { pluginTs } from '@kubb/swagger-ts'
import { pluginTanstackQuery } from '@kubb/swagger-tanstack-query'

export default defineConfig({
  root: '.',
  input: {
    path: './openapi.json',
  },
  output: {
    path: './src/generated',
    clean: true,
  },
  plugins: [
    pluginOas({
      output: false, // disable file output for oas plugin
    }),
    pluginTs({
      output: {
        path: 'models',
      },
    }),
    pluginTanstackQuery({
      output: {
        path: './hooks',
      },
      client: {
        importPath: '@/lib/api-client',
      },
    }),
  ],
})
