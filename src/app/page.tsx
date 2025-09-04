import Link from "next/link";
import { Button } from "@/components/atoms/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/atoms/ui/card";

import { Navigation } from "@/components/organisms/Navigation";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      <Navigation currentPage="home" />

      {/* Hero Section */}
      <section className="container mx-auto px-6 py-20 text-center">
        <h1 className="text-5xl font-bold mb-6">
          Welcome to My Portfolio
        </h1>
        <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
          A modern portfolio built with Next.js, Drizzle ORM, and shadcn/ui. 
          Showcasing projects and skills with a clean, responsive design.
        </p>
        <div className="flex gap-4 justify-center">
          <Link href="/portfolio">
            <Button size="lg">View My Work</Button>
          </Link>
          <Button variant="outline" size="lg">
            Learn More
          </Button>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-center mb-12">Built With</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Card>
            <CardHeader>
              <CardTitle>Next.js</CardTitle>
              <CardDescription>React Framework</CardDescription>
            </CardHeader>
            <CardContent>
              <p>Server-side rendering and static site generation for optimal performance.</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle>Drizzle ORM</CardTitle>
              <CardDescription>Database Management</CardDescription>
            </CardHeader>
            <CardContent>
              <p>Type-safe database access with PostgreSQL and automatic migrations.</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle>shadcn/ui</CardTitle>
              <CardDescription>UI Components</CardDescription>
            </CardHeader>
            <CardContent>
              <p>Beautiful, accessible, and customizable UI components.</p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-200 dark:bg-slate-900 py-8 text-center">
        <p className="text-muted-foreground">
          © 2024 Portfolio Starter. Built with modern web technologies.
        </p>
      </footer>
    </div>
  );
}
