import { NotFoundTracker } from "@/shared/components/tracking/NotFoundTracker";
import Link from "next/link";

export default function LocaleNotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-background px-6 text-center text-foreground">
      <NotFoundTracker />
      <p className="text-sm font-medium text-muted">404</p>
      <h1 className="text-3xl font-semibold tracking-tight">Page not found</h1>
      <Link href="/en" className="text-sm font-medium text-accent">
        Back to Eury
      </Link>
    </div>
  );
}
