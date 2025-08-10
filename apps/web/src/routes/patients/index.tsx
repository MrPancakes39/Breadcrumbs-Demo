import { Button } from "@/components/ui/button";
import { samplePatients, type Patient } from "@/lib/patient-data";
import { Link } from "@tanstack/react-router";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/patients/")({
  loader: async () => {
    // replace with real fetch in production
    return { patients: samplePatients };
  },
  component: PatientsComponent,
});

function PatientsComponent() {
  const { patients } = Route.useLoaderData() as { patients: Patient[] };

  return (
    <div>
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold text-gray-800">Patients</h2>
      </div>

      <ul className="mt-6 divide-y">
        {patients.map((p) => (
          <li
            key={p.id}
            className="py-4 flex items-center justify-between max-w-64"
          >
            <div className="text-lg font-medium text-gray-900">{p.name}</div>
            <Button asChild>
              <Link
                to="/patients/$patientId"
                params={{
                  patientId: p.id,
                }}
              >
                View more
              </Link>
            </Button>
          </li>
        ))}
      </ul>
    </div>
  );
}
