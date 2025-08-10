export type LabResultStatus =
  | "completed"
  | "in-progress"
  | "started"
  | "canceled";

export type LabTestResult = {
  testId: string;
  name: string;
  value: number | string;
  unit?: string;
  reference?: { low?: number; high?: number };
  flag?: "low" | "high" | "normal" | "critical";
};

export type LabResult = {
  id: string;
  patientId: string;
  patientName?: string;
  date: string; // ISO date
  status: LabResultStatus;
  orderedBy?: string;
  facility?: string;
  notes?: string;
  tests: LabTestResult[];
};

export const mockLabResults: LabResult[] = [
  {
    id: "lr1",
    patientId: "p1",
    patientName: "Aisha Khan",
    date: "2025-07-21T09:30:00.000Z",
    status: "completed",
    orderedBy: "Dr. Patel",
    facility: "Central Clinic",
    notes: "Follow up in 2 weeks for elevated glucose.",
    tests: [
      {
        testId: "t1",
        name: "Glucose (fasting)",
        value: 118,
        unit: "mg/dL",
        reference: { low: 70, high: 99 },
        flag: "high",
      },
      {
        testId: "t2",
        name: "Cholesterol (LDL)",
        value: 132,
        unit: "mg/dL",
        reference: { low: 0, high: 129 },
        flag: "high",
      },
    ],
  },
  {
    id: "lr2",
    patientId: "p2",
    patientName: "Miguel Santos",
    date: "2025-06-05T11:15:00.000Z",
    status: "in-progress",
    orderedBy: "Dr. Lopez",
    facility: "North Health",
    notes: "Awaiting confirmatory result for CBC.",
    tests: [
      {
        testId: "t3",
        name: "CBC - Hemoglobin",
        value: 13.2,
        unit: "g/dL",
        reference: { low: 13.5, high: 17.5 },
        flag: "low",
      },
      {
        testId: "t4",
        name: "CBC - WBC",
        value: 6.1,
        unit: "10^3/uL",
        reference: { low: 4.0, high: 10.5 },
        flag: "normal",
      },
    ],
  },
  {
    id: "lr3",
    patientId: "p1",
    patientName: "Aisha Khan",
    date: "2025-08-01T08:00:00.000Z",
    status: "started",
    orderedBy: "Dr. Patel",
    facility: "Central Clinic",
    notes: "Routine panel started.",
    tests: [
      {
        testId: "t5",
        name: "Electrolytes - Sodium",
        value: 140,
        unit: "mmol/L",
        reference: { low: 135, high: 145 },
        flag: "normal",
      },
    ],
  },
  {
    id: "lr4",
    patientId: "p3",
    patientName: "Lina Smith",
    date: "2025-05-12T14:45:00.000Z",
    status: "canceled",
    orderedBy: "Dr. Kim",
    facility: "West Lab",
    notes: "Patient canceled due to scheduling conflict.",
    tests: [],
  },
  {
    id: "lr5",
    patientId: "p2",
    patientName: "Miguel Santos",
    date: "2025-08-05T10:00:00.000Z",
    status: "completed",
    orderedBy: "Dr. Lopez",
    facility: "North Health",
    notes: "All values within expected range.",
    tests: [
      {
        testId: "t6",
        name: "TSH",
        value: 2.1,
        unit: "mIU/L",
        reference: { low: 0.4, high: 4.0 },
        flag: "normal",
      },
      {
        testId: "t7",
        name: "Hemoglobin A1c",
        value: "5.6",
        unit: "%",
        reference: { low: 4.0, high: 5.6 },
        flag: "normal",
      },
    ],
  },
];
