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

export default function CoursesPage() {
  return (
    <section className="py-16 space-y-8">
      <div className="space-y-3 text-center">
        <Badge variant="outline">Course catalogue</Badge>
        <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
          Learn something new today
        </h1>
        <p className="mx-auto max-w-2xl text-muted-foreground">
          Explore the available courses and create an account to track your learning.
        </p>
        <div className="flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/sign-up" className={buttonVariants()}>
            Create account
          </Link>
          <Link href="/sign-in" className={buttonVariants({ variant: "outline" })}>
            Sign in
          </Link>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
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
              <Link href="/sign-up" className={buttonVariants({ size: "sm" })}>
                Enroll
              </Link>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
