import React from "react";
import type { LabResult } from "@/lib/labtest-data";
import { format } from "date-fns";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

type Props = {
  item: LabResult;
  onOpen?: (id: string) => void;
};

export function LabResultRow({ item, onOpen }: Props) {
  const resultName =
    item.tests.length > 0 ? item.tests[0].name : "No tests (no details)";
  const date = new Date(item.date);
  return (
    <Card
      className="p-4 flex items-center justify-between gap-4 cursor-pointer
                 hover:shadow-lg transition-shadow"
      onClick={() => onOpen?.(item.id)}
      aria-label={`Open lab result ${item.id}`}
    >
      <div className="flex flex-col sm:flex-row sm:items-center sm:gap-6 flex-1">
        <div className="min-w-0">
          <div className="text-sm text-muted-foreground">Result</div>
          <div className="font-medium truncate">{resultName}</div>
          <div className="mt-2 text-xs text-muted-foreground">
            <span className="mr-2">Patient:</span>
            <span className="font-medium">
              {item.patientName ?? item.patientId}
            </span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-6">
        <div className="text-sm text-muted-foreground text-right">
          <div>{format(date, "yyyy-MM-dd")}</div>
          <div className="text-xs">{format(date, "HH:mm")}</div>
        </div>

        <div className="text-sm text-right">
          <div className="text-muted-foreground text-xs">Ordered by</div>
          <div className="font-medium">{item.orderedBy ?? "—"}</div>
        </div>

        <div>
          <Badge
            variant={
              item.status === "completed"
                ? "default"
                : item.status === "in-progress"
                ? "secondary"
                : item.status === "canceled"
                ? "destructive"
                : "outline"
            }
            className="capitalize"
          >
            {item.status}
          </Badge>
        </div>
      </div>
    </Card>
  );
}
