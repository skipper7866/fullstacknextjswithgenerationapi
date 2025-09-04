import { defineConfig } from '@kubb/core'
import { pluginOas } from '@kubb/plugin-oas'
import { pluginTs } from '@kubb/swagger-ts'
import { pluginTanstackQuery } from '@kubb/swagger-tanstack-query'
import { pluginClient } from '@kubb/swagger-client'
import { pluginZod } from '@kubb/swagger-zod'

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
    pluginOas(),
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
    pluginClient({
      output: {
        path: './client',
      },
    }),
    pluginZod({
      output: {
        path: './schemas',
      },
    }),
  ],
})