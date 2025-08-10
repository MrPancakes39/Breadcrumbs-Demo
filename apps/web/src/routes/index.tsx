import { Button } from "@/components/ui/button";
import { useBreadcrumbsManager } from "@/hooks/useBreadcrumb";
import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  component: HomeComponent,
});

function HomeComponent() {
  useBreadcrumbsManager({
    title: "Home",
    to: Route.to,
  });

  return (
    <section>
      <h1 className="text-3xl font-semibold text-primary">Welcome</h1>
      <p className="mt-4 text-gray-600">
        A lightweight patient dashboard demo using TanStack Router and
        TailwindCSS.
      </p>

      <div className="mt-6 flex gap-3">
        <Button asChild>
          <Link to="/patients">View Patients</Link>
        </Button>
        <Button variant="outline" asChild>
          <Link to="/about">About</Link>
        </Button>
      </div>
    </section>
  );
}
