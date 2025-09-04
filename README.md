# Next.js Portfolio Starter

A modern, full-stack portfolio starter template built with Next.js, Drizzle ORM, and shadcn/ui. This project provides a solid foundation for building a professional portfolio website with database integration, beautiful UI components, and a clean architecture.

## 🚀 Features

- **Next.js 15** with App Router and TypeScript
- **Drizzle ORM** for type-safe database access
- **shadcn/ui** for beautiful, accessible components
- **Tailwind CSS** for responsive styling
- **PostgreSQL** database with migrations
- **API Routes** for CRUD operations
- **Modern folder structure** for scalability

## 🛠️ Tech Stack

- **Framework**: Next.js 15 with TypeScript
- **Database**: PostgreSQL with Drizzle ORM
- **UI Components**: shadcn/ui
- **Styling**: Tailwind CSS
- **Package Manager**: npm

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd nextjs-portfolio-starter
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```
   Edit `.env` with your database connection string:
   ```
   DATABASE_URL="postgresql://username:password@localhost:5432/portfolio_db"
   ```

4. **Set up database**
   ```bash
   # Create your PostgreSQL database
   createdb portfolio_db

   # Run migrations
   npm run db:migrate
   ```

5. **Start development server**
   ```bash
   npm run dev
   ```

## 🗂️ Project Structure

```
src/
├── app/
│   ├── api/
│   │   ├── health/route.ts
│   │   ├── projects/route.ts
│   │   └── skills/route.ts
│   ├── portfolio/
│   │   └── page.tsx
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── portfolio/
│   │   ├── Navigation.tsx
│   │   ├── ProjectCard.tsx
│   │   └── SkillCard.tsx
│   └── ui/
│       ├── avatar.tsx
│       ├── badge.tsx
│       ├── button.tsx
│       ├── card.tsx
│       ├── dialog.tsx
│       └── table.tsx
└── lib/
    ├── db/
    │   ├── index.ts
    │   └── schema.ts
    └── utils.ts
```

## 🗄️ Database Schema

### Projects Table
- `id` (serial, primary key)
- `title` (varchar)
- `description` (text)
- `image_url` (varchar, optional)
- `github_url` (varchar, optional)
- `live_url` (varchar, optional)
- `technologies` (text)
- `created_at` (timestamp)
- `updated_at` (timestamp)

### Skills Table
- `id` (serial, primary key)
- `name` (varchar)
- `category` (varchar)
- `proficiency` (integer)
- `icon` (varchar, optional)
- `created_at` (timestamp)

## 📡 API Endpoints

### Projects
- `GET /api/projects` - Get all projects
- `POST /api/projects` - Create a new project

### Skills
- `GET /api/skills` - Get all skills
- `POST /api/skills` - Create a new skill

### Health Check
- `GET /api/health` - Check application health and database connection

## 🎨 UI Components

### Built-in shadcn/ui Components
- Button
- Card
- Table
- Badge
- Avatar
- Dialog

### Custom Components
- **Navigation**: Responsive navigation bar
- **ProjectCard**: Display project information with links
- **SkillCard**: Show skills with proficiency bars

## 🚀 Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run db:generate` - Generate database migrations
- `npm run db:migrate` - Run database migrations
- `npm run db:studio` - Open Drizzle Studio

## 🔧 Configuration

### Database Setup
1. Install PostgreSQL
2. Create a database named `portfolio_db`
3. Update `.env` with your connection string
4. Run migrations: `npm run db:migrate`

### Adding New shadcn/ui Components
```bash
npx shadcn@latest add [component-name]
```

## 📝 Usage

### Adding a New Project
1. Use the API endpoint: `POST /api/projects`
2. Or insert directly into the database
3. The portfolio page will automatically display projects

### Adding Skills
1. Use the API endpoint: `POST /api/skills`
2. Or insert directly into the database
3. Skills will appear on the portfolio page

## 🌐 Deployment

### Vercel (Recommended)
1. Connect your GitHub repository to Vercel
2. Add environment variables in Vercel dashboard
3. Deploy automatically on push

### Other Platforms
- Ensure PostgreSQL database is accessible
- Set environment variables
- Run migrations during build process

## 🤝 Contributing

1. Fork the project
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🆘 Support

If you encounter any issues or have questions:

1. Check the [issues page](../../issues)
2. Create a new issue with detailed information

---

Built with ❤️ using Next.js, Drizzle ORM, and shadcn/ui
