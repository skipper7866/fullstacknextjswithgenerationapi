# API Documentation Setup

This document describes the API documentation setup for the Next.js portfolio project using Swagger/OpenAPI and type generation.

## Features Implemented

### 1. Swagger/OpenAPI Documentation
- **Endpoint**: `/api/docs` - Interactive API documentation UI
- **OpenAPI Spec**: `/api/docs` (JSON format) and `openapi.json` (file)
- **Coverage**: All API routes with complete request/response schemas

### 2. API Routes Documented
- **Health Check**: `GET /api/health` - System health status
- **Projects**: 
  - `GET /api/projects` - Get all projects
  - `POST /api/projects` - Create new project
- **Skills**:
  - `GET /api/skills` - Get all skills
  - `POST /api/skills` - Create new skill

### 3. TypeScript Type Generation
- **Auto-generated types** from OpenAPI specification
- **React Query hooks** for API integration
- **Manual generation script** as Kubb.dev fallback

## Usage

### View API Documentation
1. Start the development server:
   ```bash
   npm run dev
   ```
2. Open browser to: http://localhost:3000/api/docs

### Generate Types
Run the type generation script:
```bash
npm run generate:types
```

This will generate:
- `src/generated/types.ts` - TypeScript interfaces
- `src/generated/hooks.ts` - React Query hooks

### Update Documentation
When you modify API routes, ensure you:
1. Update JSDoc comments in route files
2. Run type generation to update schemas
3. Test the documentation endpoint

## File Structure

```
nextjs-portfolio-starter/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── health/route.ts          # Health API with JSDoc
│   │   │   ├── projects/route.ts        # Projects API with JSDoc
│   │   │   ├── skills/route.ts          # Skills API with JSDoc
│   │   │   └── docs/route.ts            # Swagger UI endpoint
│   ├── generated/
│   │   ├── types.ts                     # Auto-generated types
│   │   └── hooks.ts                     # Auto-generated hooks
│   └── lib/
│       ├── swagger.ts                   # Swagger configuration
│       └── openapi-spec.ts              # OpenAPI spec generation
├── scripts/
│   ├── generate-types.js                # Manual type generation
│   ├── kubb-generate.js                 # Kubb troubleshooting
│   └── convert-to-yaml.js               # YAML conversion utility
├── openapi.json                         # OpenAPI specification
├── kubb.config.ts                       # Kubb configuration
└── package.json                         # Dependencies & scripts
```

## Dependencies

### Main Dependencies
```json
{
  "swagger-jsdoc": "^6.2.8",
  "swagger-ui-react": "^5.12.0",
  "@kubb/cli": "^2.8.0",
  "@kubb/core": "^2.8.0",
  "@kubb/plugin-oas": "^2.8.0",
  "@kubb/plugin-ts": "^2.8.0",
  "@kubb/plugin-tanstack-query": "^2.8.0"
}
```

### Development Scripts
```json
{
  "scripts": {
    "generate:types": "node scripts/generate-types.js",
    "generate:openapi": "node scripts/generate-openapi.js",
    "docs": "npm run generate:openapi && npm run generate:types"
  }
}
```

## Troubleshooting

### Kubb Generation Issues
Kubb.dev may have issues with file extension detection. If you encounter errors:

1. **Use manual generation**: `npm run generate:types`
2. **Check OpenAPI spec**: Ensure `openapi.json` is valid JSON
3. **Verify file paths**: All paths should be relative to project root

### Swagger UI Issues
If the documentation UI doesn't load:
1. Check that the development server is running
2. Verify all dependencies are installed
3. Ensure route files have proper JSDoc comments

## Best Practices

1. **Keep JSDoc updated**: Always update comments when modifying API routes
2. **Run generation after changes**: Update types and hooks when API changes
3. **Test documentation**: Verify endpoints work in Swagger UI
4. **Version control**: Keep generated files in version control for consistency

## Future Enhancements

- [ ] Add authentication endpoints
- [ ] Implement API versioning
- [ ] Add rate limiting documentation
- [ ] Include example requests/responses
- [ ] Add error code documentation