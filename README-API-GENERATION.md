# Next.js Portfolio Starter with Automatic API Generation

A modern Next.js portfolio starter template with automatic OpenAPI specification generation and Kubb code generation.

## 🚀 Features

- **Next.js 15** with App Router
- **Drizzle ORM** with PostgreSQL
- **Automatic OpenAPI Generation** from JSDoc annotations
- **Kubb Integration** for automatic TypeScript types, React Query hooks, and Zod schemas
- **Fully Typed API** with end-to-end type safety
- **Swagger UI** for API documentation

## 📦 Installation

```bash
npm install
```

## 🔧 Automatic API Generation System

### How It Works

1. **Write API Routes** with JSDoc annotations
2. **Run Generation** to create OpenAPI spec and types
3. **Use Generated Hooks** in your frontend

### Available Scripts

```bash
# Generate OpenAPI specification only
npm run generate:openapi

# Generate everything (OpenAPI + Kubb + Types)
npm run generate:all

# Development with auto-generation
npm run dev:with-generate
```

### Creating a New Table & API

1. **Add Database Schema** in `src/lib/db/schema.ts`:

```typescript
export const yourTable = pgTable('your_table', {
  id: serial('id').primaryKey(),
  name: varchar('name', { length: 100 }).notNull(),
  // ... other fields
});

export type YourTable = typeof yourTable.$inferSelect;
export type NewYourTable = typeof yourTable.$inferInsert;
```

2. **Create API Route** in `src/app/api/your-route/route.ts`:

```typescript
/**
 * @swagger
 * /api/your-route:
 *   get:
 *     summary: Get all items
 *     description: Retrieve items
 *     tags: [YourTag]
 *     responses:
 *       200:
 *         description: Successful
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/YourTable'
 */
export async function GET() {
  // Your implementation
}
```

3. **Run Generation**:

```bash
npm run generate:all
```

4. **Use in Frontend**:

```typescript
import { useGetYourTable, usePostYourTable } from '@/generated/hooks';

function MyComponent() {
  const { data } = useGetYourTable();
  const { mutate } = usePostYourTable();
  
  // Your component logic
}
```

## 📁 Project Structure

```
src/
├── app/
│   ├── api/                 # API routes with JSDoc
│   ├── api-docs/            # Swagger UI
│   └── portfolio/           # Main app pages
├── generated/               # Auto-generated files
│   ├── client/              # API client
│   ├── hooks/               # React Query hooks
│   ├── models/              # TypeScript types
│   └── schemas/             # Zod schemas
├── lib/
│   └── db/
│       ├── index.ts         # Database connection
│       └── schema.ts        # Database schemas
scripts/
├── generate-all.js          # Full generation script
├── generate-openapi.js      # OpenAPI generation
└── generate-types.js        # Type generation
```

## 🛠️ Configuration

### Environment Variables

```env
DATABASE_URL=postgresql://username:password@localhost:5432/yourdb
```

### Kubb Configuration

See `kubb.config.ts` for Kubb setup with:
- TypeScript types generation
- React Query hooks
- Zod schemas
- API client

## 📚 API Documentation

Access Swagger UI at `/api-docs` when running the development server.

## 🚀 Deployment

1. Set up PostgreSQL database
2. Configure environment variables
3. Run migrations: `npm run db:migrate`
4. Deploy to your preferred platform (Vercel, Netlify, etc.)

## 🤝 Contributing

1. Fork the repository
2. Create feature branch
3. Commit changes
4. Push to branch
5. Create Pull Request

## 📄 License

MIT License - feel free to use this template for your projects!