import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { courses } from "@/constants/courses";

export default function MyCoursesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">My Courses</h1>
        <p className="text-muted-foreground">
          Browse the catalogue and open a course to see its lessons.
        </p>
      </div>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {courses.map((course) => (
          <Card key={course.slug} className="flex flex-col">
            <CardHeader>
              <div className="flex items-center gap-2">
                <Badge variant="outline">{course.category}</Badge>
                <Badge>{course.level}</Badge>
              </div>
              <CardTitle>{course.title}</CardTitle>
              <CardDescription>{course.description}</CardDescription>
            </CardHeader>
            <CardContent className="mt-auto flex items-center justify-between">
              <span className="text-sm text-muted-foreground">
                {course.lessons.length} lessons
              </span>
              <Link
                href={`/dashboard/courses/${course.slug}`}
                className={buttonVariants({ size: "sm" })}
              >
                Open course
              </Link>
            </CardContent>
          </Card>
        ))}
      </section>
    </div>
  );
}
