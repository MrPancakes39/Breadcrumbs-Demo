import { useBreadcrumbsManager } from "@/hooks/useBreadcrumb";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/about")({
  component: AboutComponent,
});

function AboutComponent() {
  useBreadcrumbsManager({
    title: "About",
    to: Route.to,
  });

  return (
    <div>
      <h2 className="text-2xl font-semibold text-gray-800">About</h2>
      <p className="mt-4 text-gray-600">
        This demo shows file-based routing with TanStack Router and a beautiful
        Tailwind-driven UI. Use this as a starting point for a patient dashboard
        or clinic admin panel.
      </p>

      <div className="mt-6 text-sm text-gray-500">
        Built in 2025 — adapt routes and loaders to your API.
      </div>
    </div>
  );
}
