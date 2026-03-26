import { Dumbbell } from "lucide-react";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex items-center justify-center px-4" style={{ background: "#0e0e0e" }}>
      <div className="w-full max-w-sm">
        <div className="mb-8 text-center flex flex-col items-center gap-3">
          <div className="w-11 h-11 rounded-2xl flex items-center justify-center" style={{ background: "#7c3aed" }}>
            <Dumbbell size={20} color="#ede0ff" />
          </div>
          <h1 className="text-2xl font-bold tracking-tight" style={{ fontFamily: "Manrope, sans-serif", color: "#d2bbff" }}>
            BuildCore
          </h1>
          <p className="mt-1 text-sm" style={{ color: "#958da1" }}>
            Construis ta discipline, jour après jour.
          </p>
        </div>
        {children}
      </div>
    </div>
  );
}
