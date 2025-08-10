import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  component: HomeComponent,
});

function HomeComponent() {
  return (
    <section>
      <h1 className="text-3xl font-semibold text-primary">Welcome</h1>
      <p className="mt-4 text-gray-600">
        A lightweight patient dashboard demo using TanStack Router and
        TailwindCSS.
      </p>

      <div className="mt-6 flex gap-3">
        <a
          href="/patients"
          className="inline-block bg-primary text-white px-4 py-2 rounded-md shadow hover:bg-teal-600 transition"
        >
          View Patients
        </a>
        <a
          href="/about"
          className="inline-block border border-gray-200 px-4 py-2 rounded-md text-gray-700 hover:bg-gray-50 transition"
        >
          About
        </a>
      </div>
    </section>
  );
}
