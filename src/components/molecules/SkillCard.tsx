import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/atoms/ui/card";

export interface Skill {
  name: string;
  category: string;
  proficiency: number;
  icon?: string;
}

interface SkillCardProps {
  skill: Skill;
}

export function SkillCard({ skill }: SkillCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{skill.name}</CardTitle>
        <CardDescription>{skill.category}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2 mb-2">
          <div
            className="bg-blue-600 h-2 rounded-full transition-all duration-300"
            style={{ width: `${skill.proficiency}%` }}
          />
        </div>
        <div className="flex justify-between items-center">
          <span className="text-sm text-muted-foreground">
            Proficiency
          </span>
          <span className="text-sm font-medium">
            {skill.proficiency}%
          </span>
        </div>
      </CardContent>
    </Card>
  );
}