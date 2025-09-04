# API Documentation & Code Generation Workflow

This document outlines the complete workflow for API documentation and automated code generation in the Next.js portfolio project.

## 📋 Complete Workflow Table

| Step | Task | Status | Files Generated/Modified | Command |
|------|------|---------|--------------------------|---------|
| 1 | Install dependencies | ✅ Completed | [`package.json`](package.json) | `npm install swagger-jsdoc swagger-ui-react` |
| 2 | Create Swagger config | ✅ Completed | [`src/lib/swagger.ts`](src/lib/swagger.ts) | - |
| 3 | Add JSDoc to Health API | ✅ Completed | [`src/app/api/health/route.ts`](src/app/api/health/route.ts) | - |
| 4 | Add JSDoc to Projects API | ✅ Completed | [`src/app/api/projects/route.ts`](src/app/api/projects/route.ts) | - |
| 5 | Add JSDoc to Skills API | ✅ Completed | [`src/app/api/skills/route.ts`](src/app/api/skills/route.ts) | - |
| 6 | Create Swagger UI endpoint | ✅ Completed | [`src/app/api/docs/route.ts`](src/app/api/docs/route.ts) | - |
| 7 | Test Swagger documentation | ✅ Completed | - | `curl http://localhost:3000/api/docs` |
| 8 | Install Kubb dependencies | ✅ Completed | [`package.json`](package.json) | `npm install @kubb/cli @kubb/core @kubb/plugin-oas @kubb/swagger-ts @kubb/swagger-tanstack-query` |
| 9 | Create Kubb config | ✅ Completed | [`kubb.config.ts`](kubb.config.ts) | - |
| 10 | Fix version compatibility | ✅ Completed | [`package.json`](package.json) | `npm install @kubb/cli@2.28.4` |
| 11 | Add Axios client plugin | ✅ Completed | [`kubb.config.ts`](kubb.config.ts) | `npm install @kubb/swagger-client` |
| 12 | Add Zod schema plugin | ✅ Completed | [`kubb.config.ts`](kubb.config.ts) | `npm install @kubb/swagger-zod` |
| 13 | Generate code with Kubb | ✅ Completed | [`src/generated/`](src/generated/) | `npx kubb generate` |

## 🏗️ Architecture Overview

### API Documentation Flow
```
JSDoc Comments → swagger-jsdoc → OpenAPI Spec → Swagger UI
```

### Code Generation Flow  
```
OpenAPI Spec → Kubb.dev → TypeScript Types + React Query Hooks + Axios Client + Zod Schemas
```

## 📁 Generated File Structure

```
src/generated/
├── client/                 # Axios client functions
│   ├── getHealth.ts       # Health API client
│   ├── getProjects.ts     # Projects GET client  
│   ├── getSkills.ts       # Skills GET client
│   ├── postProjects.ts    # Projects POST client
│   ├── postSkills.ts      # Skills POST client
│   └── index.ts           # Client exports
├── hooks/                 # React Query hooks
│   ├── useGetHealth.ts    # Health hook
│   ├── useGetProjects.ts  # Projects GET hook
│   ├── useGetSkills.ts    # Skills GET hook
│   ├── usePostProjects.ts # Projects POST hook  
│   ├── usePostSkills.ts   # Skills POST hook
│   └── index.ts           # Hooks exports
├── models/                # TypeScript interfaces
│   ├── Project.ts         # Project model
│   ├── Skill.ts           # Skill model
│   ├── HealthResponse.ts  # Health response
│   ├── ErrorResponse.ts   # Error response
│   └── index.ts           # Model exports
└── schemas/               # Zod validation schemas
    ├── projectSchema.ts   # Project validation
    ├── skillSchema.ts     # Skill validation
    ├── healthResponseSchema.ts # Health validation
    ├── errorResponseSchema.ts  # Error validation
    └── index.ts           # Schema exports
```

## 🚀 Usage Examples

### Using Axios Client
```typescript
import { getProjects } from '@/generated/client'

// Get all projects
const projects = await getProjects()
```

### Using React Query Hooks
```typescript
import { useGetProjects } from '@/generated/hooks'

function ProjectsComponent() {
  const { data, isLoading, error } = useGetProjects()
  // Render projects...
}
```

### Using Zod Schemas
```typescript
import { projectSchema } from '@/generated/schemas'

// Validate project data
const validation = projectSchema.safeParse(projectData)
if (!validation.success) {
  console.error(validation.error)
}
```

## ⚙️ Configuration Files

### Kubb Configuration ([`kubb.config.ts`](kubb.config.ts))
```typescript
export default defineConfig({
  input: { path: './openapi.json' },
  output: { path: './src/generated', clean: true },
  plugins: [
    pluginOas(),
    pluginTs({ output: { path: 'models' } }),
    pluginTanstackQuery({ output: { path: './hooks' } }),
    pluginClient({ output: { path: './client' } }),
    pluginZod({ output: { path: './schemas' } }),
  ],
})
```

### Swagger Configuration ([`src/lib/swagger.ts`](src/lib/swagger.ts))
```typescript
const options: swaggerJsdoc.Options = {
  definition: {
    openapi: '3.0.0',
    info: { title: 'Portfolio API', version: '1.0.0' },
    servers: [{ url: 'http://localhost:3000/api' }],
  },
  apis: ['./src/app/api/**/route.ts'],
}
```

## 🔄 Regeneration Process

When API changes are made:

1. **Update JSDoc comments** in route files
2. **Generate OpenAPI spec**: The spec is auto-generated when Swagger UI is accessed
3. **Run Kubb generation**: 
   ```bash
   npx kubb generate
   ```
4. **Verify generated code**: Check the `src/generated/` directory

## 🛠️ Troubleshooting

### Common Issues
1. **Version Mismatch**: Ensure all Kubb packages are same version (2.28.4)
2. **OpenAPI Spec**: Verify `openapi.json` is valid JSON
3. **File Paths**: All paths should be relative to project root

### Regeneration Commands
```bash
# Manual type generation (fallback)
npm run generate:types

# Kubb generation  
npx kubb generate

# View documentation
open http://localhost:3000/api/docs
```

## 📊 Generated File Count
- **Total Files**: 40 generated files
- **Client Functions**: 5 files
- **React Hooks**: 5 files  
- **TypeScript Models**: 9 files
- **Zod Schemas**: 9 files
- **Index Files**: 4 files
- **JSON Schemas**: 4 files

This workflow ensures full-stack type safety with automated code generation from API documentation.