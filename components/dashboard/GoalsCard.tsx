import Link from "next/link";
import { Target } from "lucide-react";
import type { Goal } from "@/types/database";

interface Props {
  goals: Goal[];
}

export default function GoalsCard({ goals }: Props) {
  return (
    <div
      className="rounded-2xl p-5 flex flex-col gap-4"
      style={{ background: "#201f1f", border: "1px solid #4a4455" }}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Target size={15} color="#4edea3" />
          <h3 className="text-sm font-semibold" style={{ fontFamily: "Manrope, sans-serif", color: "#e5e2e1" }}>
            Objectifs actifs
          </h3>
        </div>
        <Link href="/profil" className="text-xs font-medium" style={{ color: "#d2bbff" }}>
          Gérer
        </Link>
      </div>

      {goals.length === 0 ? (
        <p className="text-sm py-2 text-center" style={{ color: "#958da1" }}>
          Aucun objectif défini.
        </p>
      ) : (
        <div className="flex flex-col gap-3">
          {goals.map((g) => (
            <div key={g.id} className="flex items-start gap-3">
              <div
                className="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0"
                style={{ background: "#4edea3" }}
              />
              <div>
                <p className="text-sm font-medium" style={{ color: "#e5e2e1" }}>
                  {g.title}
                </p>
                {g.description && (
                  <p className="text-xs mt-0.5 line-clamp-1" style={{ color: "#958da1" }}>
                    {g.description}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
