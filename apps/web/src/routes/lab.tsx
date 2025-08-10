import { useBreadcrumbsManager } from "@/hooks/useBreadcrumb";
import { createFileRoute, Outlet } from "@tanstack/react-router";

export const Route = createFileRoute("/lab")({
  component: LabTestsPageWrapper,
});

function LabTestsPageWrapper() {
  useBreadcrumbsManager({
    title: "Lab Tests",
    to: Route.to,
  });

  return <Outlet />;
}
