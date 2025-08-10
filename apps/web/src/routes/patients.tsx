import { useBreadcrumbsManager } from "@/hooks/useBreadcrumb";
import { createFileRoute, Outlet } from "@tanstack/react-router";

export const Route = createFileRoute("/patients")({
  component: PatientsWrapperComponent,
});

function PatientsWrapperComponent() {
  useBreadcrumbsManager({
    title: "Patients",
    to: Route.to,
  });

  return <Outlet />;
}
