import { Navigation } from "@/components/organisms/Navigation";
import { Button } from "@/components/atoms/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/atoms/ui/card";
import { Badge } from "@/components/atoms/ui/badge";

// Mock data for demonstration - in real app, this would come from database
const mockProjects = [
  {
    id: 1,
    title: "E-Commerce Platform",
    description: "A full-stack e-commerce platform built with React, Node.js, and PostgreSQL.",
    technologies: ["React", "Node.js", "PostgreSQL", "Tailwind CSS"],
    githubUrl: "https://github.com/example/ecommerce",
    liveUrl: "https://ecommerce.example.com",
  },
  {
    id: 2,
    title: "Task Management App",
    description: "A collaborative task management application with real-time updates.",
    technologies: ["Next.js", "Socket.io", "MongoDB", "TypeScript"],
    githubUrl: "https://github.com/example/taskapp",
    liveUrl: "https://taskapp.example.com",
  },
  {
    id: 3,
    title: "Weather Dashboard",
    description: "A responsive weather dashboard with location-based forecasts.",
    technologies: ["Vue.js", "OpenWeather API", "Chart.js", "CSS Grid"],
    githubUrl: "https://github.com/example/weather",
    liveUrl: "https://weather.example.com",
  },
];

const mockSkills = [
  { name: "React", category: "Frontend", proficiency: 90 },
  { name: "Next.js", category: "Frontend", proficiency: 85 },
  { name: "TypeScript", category: "Language", proficiency: 88 },
  { name: "Node.js", category: "Backend", proficiency: 82 },
  { name: "PostgreSQL", category: "Database", proficiency: 78 },
  { name: "Tailwind CSS", category: "Styling", proficiency: 92 },
];

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      <Navigation currentPage="portfolio" />

      <div className="container mx-auto px-6 py-12">
        {/* Projects Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-8 text-center">My Projects</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mockProjects.map((project) => (
              <Card key={project.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle>{project.title}</CardTitle>
                  <CardDescription>{project.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.map((tech) => (
                      <Badge key={tech} variant="secondary">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    {project.githubUrl && (
                      <Button size="sm" variant="outline" asChild>
                        <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                          GitHub
                        </a>
                      </Button>
                    )}
                    {project.liveUrl && (
                      <Button size="sm" asChild>
                        <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                          Live Demo
                        </a>
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Skills Section */}
        <section>
          <h2 className="text-3xl font-bold mb-8 text-center">Skills & Technologies</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mockSkills.map((skill) => (
              <Card key={skill.name}>
                <CardHeader>
                  <CardTitle>{skill.name}</CardTitle>
                  <CardDescription>{skill.category}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2">
                    <div
                      className="bg-blue-600 h-2 rounded-full"
                      style={{ width: `${skill.proficiency}%` }}
                    />
                  </div>
                  <p className="text-sm text-muted-foreground mt-2">
                    {skill.proficiency}% proficiency
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </div>

      {/* Footer */}
      <footer className="bg-slate-200 dark:bg-slate-900 py-8 text-center mt-16">
        <p className="text-muted-foreground">
          © 2024 Portfolio Starter. Built with modern web technologies.
        </p>
      </footer>
    </div>
  );
}