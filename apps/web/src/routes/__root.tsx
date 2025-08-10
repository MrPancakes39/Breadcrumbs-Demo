import { Toaster } from "@/components/ui/sonner";
import {
  HeadContent,
  Link,
  Outlet,
  createRootRouteWithContext,
} from "@tanstack/react-router";
import { TanStackRouterDevtools } from "@tanstack/react-router-devtools";
import "../index.css";
import { BreadcrumbContent } from "@/components/BreadcrumbContent";

export interface RouterAppContext {}

export const Route = createRootRouteWithContext<RouterAppContext>()({
  component: RootComponent,
});

function RootComponent() {
  return (
    <>
      <HeadContent />
      <div className="min-h-screen flex flex-col">
        <header className="bg-white">
          <div className="border-b">
            <div className="w-4xl mx-auto px-6 py-4 flex items-center justify-between">
              <Link to="/" className="text-2xl font-semibold text-primary">
                HealthPortal
              </Link>

              <nav className="space-x-4 text-sm">
                <Link
                  to="/"
                  className="text-gray-600 hover:text-primary transition"
                >
                  Home
                </Link>
                <Link
                  to="/patients"
                  className="text-gray-600 hover:text-primary transition"
                >
                  Patients
                </Link>
                <Link
                  to="/lab"
                  className="text-gray-600 hover:text-primary transition"
                >
                  Lab Results
                </Link>
                <Link
                  to="/about"
                  className="text-gray-600 hover:text-primary transition"
                >
                  About
                </Link>
              </nav>
            </div>
          </div>
          <div className="border-b">
            <div className="w-4xl mx-auto text-sm py-2 px-6">
              <BreadcrumbContent />
            </div>
          </div>
        </header>

        <main className="flex-1 w-4xl mx-auto px-6 py-10">
          <Outlet />
        </main>

        <footer className="bg-white border-t">
          <div className="w-4xl mx-auto px-6 py-6 text-sm text-gray-500">
            © {new Date().getFullYear()} HealthPortal — Built with Tailwind &
            TanStack Router
          </div>
        </footer>
      </div>
      <Toaster richColors />
      <TanStackRouterDevtools position="bottom-left" />
    </>
  );
}
