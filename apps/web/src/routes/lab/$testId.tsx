import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/lab/$testId")({
  component: RouteComponent,
});

function RouteComponent() {
  return <div>Hello "/lab/$testId"!</div>;
}
