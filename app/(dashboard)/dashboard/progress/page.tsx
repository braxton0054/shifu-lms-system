import { BookOpen, CheckCircle2, Clock } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { OverviewChart } from "@/components/dashboard/overview-chart";
import { courses } from "@/constants/courses";

export default function ProgressPage() {
  const lessonCount = courses.reduce(
    (total, course) => total + course.lessons.length,
    0,
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Progress</h1>
        <p className="text-muted-foreground">
          An overview of the learning material available on your account.
        </p>
      </div>

      <section className="grid gap-4 sm:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardDescription>Courses</CardDescription>
            <BookOpen className="size-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">{courses.length}</p>
            <p className="text-sm text-muted-foreground">Available to open</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardDescription>Lessons</CardDescription>
            <Clock className="size-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">{lessonCount}</p>
            <p className="text-sm text-muted-foreground">Across all courses</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardDescription>Completed</CardDescription>
            <CheckCircle2 className="size-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">0%</p>
            <p className="text-sm text-muted-foreground">Start a course to track progress</p>
          </CardContent>
        </Card>
      </section>

      <Card>
        <CardHeader>
          <CardTitle>Learning activity</CardTitle>
          <CardDescription>Weekly learning overview</CardDescription>
        </CardHeader>
        <CardContent>
          <OverviewChart />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Course breakdown</CardTitle>
          <CardDescription>Lessons in each course</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {courses.map((course) => (
            <div
              key={course.slug}
              className="flex items-center justify-between rounded-lg border p-4"
            >
              <p className="font-medium">{course.title}</p>
              <Badge variant="secondary">
                {course.lessons.length} lessons
              </Badge>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
