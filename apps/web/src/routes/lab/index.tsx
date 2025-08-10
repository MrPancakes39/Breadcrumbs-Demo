import { createFileRoute } from "@tanstack/react-router";

import { useMemo, useState } from "react";
import { mockLabResults, type LabResult } from "@/lib/labtest-data";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { LabResultRow } from "@/components/LabResultRow";
import { Plus } from "lucide-react";
import { useBreadcrumbsManager } from "@/hooks/useBreadcrumb";
import { z } from "zod";

const STATUS_OPTIONS = [
  "all",
  "completed",
  "in-progress",
  "started",
  "canceled",
] as const;

const searchSchema = z.object({
  query: z.string().default(""),
  status: z.enum(STATUS_OPTIONS).default("all"),
});

export const Route = createFileRoute("/lab/")({
  component: LabResultsListPage,
  validateSearch: searchSchema,
});

function LabResultsListPage() {
  const navigate = Route.useNavigate();
  const search = Route.useSearch();

  useBreadcrumbsManager({
    title: "Lab Results",
    to: Route.to,
    search,
    operation: "update",
  });

  const setQuery = (q: typeof search.query) =>
    navigate({ search: (prev) => ({ ...prev, query: q }) });
  const setStatus = (s: typeof search.status) =>
    navigate({ search: (prev) => ({ ...prev, status: s }) });

  const results = useMemo(() => {
    const q = search.query.trim().toLowerCase();
    return mockLabResults
      .filter((r) => {
        if (search.status !== "all" && r.status !== search.status) return false;
        if (!q) return true;
        // search by test name or patient name
        const testMatch = r.tests.some((t) => t.name.toLowerCase().includes(q));
        const patientMatch =
          (r.patientName ?? "").toLowerCase().includes(q) ||
          r.patientId.toLowerCase().includes(q);
        return testMatch || patientMatch;
      })
      .sort((a, b) => +new Date(b.date) - +new Date(a.date));
  }, [search.query, search.status]);

  function openResult(id: string) {
    navigate({
      to: "$testId",
      params: {
        testId: id,
      },
    });
  }

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <header className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold">Lab Results</h1>
          <p className="text-sm text-muted-foreground">
            Search and filter lab results. Click a row for full details.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Input
            placeholder="Search test or patient (e.g. 'glucose' or 'Aisha')"
            value={search.query}
            onChange={(e) => setQuery(e.target.value)}
            className="min-w-[220px]"
          />

          <Select onValueChange={(v) => setStatus(v as any)}>
            <SelectTrigger className="w-[140px] capitalize">
              {`Status: ${search.status}`}
            </SelectTrigger>
            <SelectContent>
              {STATUS_OPTIONS.map((s) => (
                <SelectItem key={s} value={s} className="capitalize">
                  {s}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Button
            variant="secondary"
            onClick={() => {
              setQuery("");
              setStatus("all");
            }}
            aria-label="Reset filters"
          >
            Reset
          </Button>

          <Button
            onClick={() => {
              // Example CTA (not required). Could open new order modal.
              alert("Create order (example)");
            }}
          >
            <Plus className="mr-2 h-4 w-4" />
            New
          </Button>
        </div>
      </header>

      <main className="space-y-3">
        {results.length === 0 ? (
          <div className="text-center py-16 text-muted-foreground">
            No results match your filters.
          </div>
        ) : (
          results.map((item: LabResult) => (
            <LabResultRow key={item.id} item={item} onOpen={openResult} />
          ))
        )}
      </main>
    </div>
  );
}
