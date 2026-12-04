import Link from "next/link";
import { BookOpen } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function CoursesPage() {
  return (
    <section className="flex min-h-[70vh] flex-col items-center justify-center py-20">
      <Card className="w-full max-w-lg text-center">
        <CardHeader>
          <div className="mx-auto mb-2 flex size-12 items-center justify-center rounded-full bg-primary/10 text-primary">
            <BookOpen className="size-6" aria-hidden="true" />
          </div>
          <CardTitle className="text-2xl">Courses are coming soon</CardTitle>
          <CardDescription>
            The course catalogue is not available yet. Create an account and
            start learning as soon as the first courses go live.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/sign-up" className={buttonVariants()}>
            Create account
          </Link>
          <Link
            href="/sign-in"
            className={buttonVariants({ variant: "outline" })}
          >
            Sign in
          </Link>
        </CardContent>
      </Card>
    </section>
  );
}
