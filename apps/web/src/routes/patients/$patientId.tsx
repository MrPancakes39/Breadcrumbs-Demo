import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { useBreadcrumbsManager } from "@/hooks/useBreadcrumb";
import { samplePatients, type Patient } from "@/lib/patient-data";

export const Route = createFileRoute("/patients/$patientId")({
  component: PatientDetailsComponent,
});

function PatientDetailsComponent() {
  const { patientId } = Route.useParams();

  const patient = samplePatients.find((p) => p.id === patientId);

  if (!patient) {
    return <div>Patient not found</div>;
  }

  return <PatientDetails patient={patient} />;
}

function PatientDetails({ patient }: { patient: Patient }) {
  useBreadcrumbsManager({
    title: patient.name,
    to: Route.to,
    params: {
      patientId: patient.id,
    },
  });

  return (
    <div className="flex flex-col gap-5 items-start">
      <Button asChild>
        <Link to="/patients">
          <ArrowLeft />
          Back
        </Link>
      </Button>
      <div className="flex flex-col gap-2">
        <h2 className="text-2xl font-semibold text-gray-800">{patient.name}</h2>
        <p className="text-gray-600">{patient.age} years old</p>
        <p className="text-gray-600">Last visit: {patient.lastVisit}</p>
      </div>
    </div>
  );
}
