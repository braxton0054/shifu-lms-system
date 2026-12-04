import Link from "next/link";
import { notFound } from "next/navigation";
import { BookOpen, Clock } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { courses, getCourse } from "@/constants/courses";

export const instant = false;

export function generateStaticParams() {
  return courses.map((course) => ({ slug: course.slug }));
}

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const course = getCourse(slug);

  if (!course) notFound();

  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <Link
          href="/dashboard/courses"
          className={buttonVariants({ variant: "ghost", size: "sm" })}
        >
          Back to courses
        </Link>
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="outline">{course.category}</Badge>
          <Badge>{course.level}</Badge>
        </div>
        <h1 className="text-2xl font-bold tracking-tight">{course.title}</h1>
        <p className="text-muted-foreground">{course.description}</p>
        <p className="text-sm text-muted-foreground">{course.lessons.length} lessons</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Lessons</CardTitle>
          <CardDescription>Follow the lessons in order.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {course.lessons.map((lesson, index) => (
            <div
              key={lesson.title}
              className="flex items-center justify-between rounded-lg border p-4"
            >
              <div className="flex items-center gap-3">
                <div className="flex size-9 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <BookOpen className="size-4" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-medium">
                    {index + 1}. {lesson.title}
                  </p>
                  <p className="text-sm text-muted-foreground flex items-center gap-1">
                    <Clock className="size-3.5" aria-hidden="true" />
                    {lesson.duration}
                  </p>
                </div>
              </div>
              <Badge variant="secondary">Ready</Badge>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
