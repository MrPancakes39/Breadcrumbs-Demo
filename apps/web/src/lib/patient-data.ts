export type Patient = {
  id: string;
  name: string;
  age: number;
  lastVisit: string;
};

export const samplePatients: Patient[] = [
  { id: "p1", name: "Aisha Khan", age: 34, lastVisit: "2025-07-21" },
  { id: "p2", name: "Miguel Santos", age: 46, lastVisit: "2025-06-05" },
  { id: "p3", name: "Lina Smith", age: 29, lastVisit: "2025-08-01" },
];
