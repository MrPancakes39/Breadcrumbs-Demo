import { Button } from "@/components/ui/button";
import { useBreadcrumbsManager } from "@/hooks/useBreadcrumb";
import { mockLabResults, type LabResult } from "@/lib/labtest-data";
import { createFileRoute, useRouter } from "@tanstack/react-router";
import { format } from "date-fns";
import { ArrowLeft } from "lucide-react";

export const Route = createFileRoute("/lab/$testId")({
  component: LabTestResultsPage,
});

function LabTestResultsPage() {
  const { testId } = Route.useParams();
  const result = mockLabResults.find((r) => r.id === testId);

  if (!result) {
    return <div>Result not found</div>;
  }

  return <LabResultDetail test={result} />;
}

function LabResultDetail({ test }: { test: LabResult }) {
  useBreadcrumbsManager({
    title: `Test #${test.id}`,
    to: Route.to,
    params: {
      testId: test.id,
    },
  });

  const router = useRouter();

  function goBack() {
    router.history.back();
  }

  return (
    <div>
      <Button onClick={goBack}>
        <ArrowLeft />
        Back
      </Button>
      <div className="p-6 max-w-4xl mx-auto">
        <h1 className="text-2xl font-semibold">{test.tests[0].name}</h1>
        <p className="text-sm text-muted-foreground">
          {test.patientName ?? test.patientId}
        </p>
        <p className="text-sm text-muted-foreground">
          Ordered by {test.orderedBy ?? "—"} on{" "}
          {format(new Date(test.date), "yyyy-MM-dd")}
        </p>

        <div className="mt-6 flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <h2 className="text-lg font-medium">Results</h2>
            <div className="flex flex-col gap-2">
              {test.tests.map((t) => (
                <div key={t.testId} className="flex items-center gap-2">
                  <div className="text-sm text-muted-foreground">{t.name}</div>
                  <div className="font-medium">{t.value}</div>
                  <div className="text-xs text-muted-foreground">
                    {t.unit ?? "—"}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* TODO: add more details */}
        </div>
      </div>
    </div>
  );
}
