import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 px-4 text-center">
      <div className="space-y-2">
        <h1 className="text-2xl font-semibold">404 — page not found</h1>
        <p className="text-muted-foreground">The page you are looking for does not exist.</p>
      </div>
      <Link href="/" className={buttonVariants()}>
        Go home
      </Link>
    </main>
  );
}
