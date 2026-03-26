import Link from "next/link";
import { Sparkles } from "lucide-react";

interface Props {
  userName?: string | null;
}

// Static motivational tips — rotates daily
const tips = [
  "La discipline, c'est choisir entre ce que tu veux maintenant et ce que tu veux vraiment.",
  "Une habitude solide se construit en répétitions, pas en intensité.",
  "Commence petit. La régularité bat toujours l'intensité sporadique.",
  "Chaque action cohérente renforce l'identité que tu veux avoir.",
  "Le progrès invisible d'aujourd'hui devient le résultat visible de demain.",
  "Fais-le même quand tu n'en as pas envie. C'est là que se construit le caractère.",
  "La motivation démarre le moteur. La discipline le maintient en marche.",
];

export default function AIFocusCard({ userName }: Props) {
  const dayIndex = new Date().getDay();
  const tip = tips[dayIndex % tips.length];

  return (
    <div
      className="rounded-2xl p-5 flex flex-col gap-4"
      style={{
        background: "linear-gradient(135deg, #7c3aed22 0%, #201f1f 60%)",
        border: "1px solid #7c3aed44",
      }}
    >
      <div className="flex items-center gap-2">
        <div
          className="w-7 h-7 rounded-lg flex items-center justify-center"
          style={{ background: "#7c3aed" }}
        >
          <Sparkles size={13} color="#ede0ff" />
        </div>
        <h3 className="text-sm font-semibold" style={{ fontFamily: "Manrope, sans-serif", color: "#e5e2e1" }}>
          Focus du jour
        </h3>
      </div>

      <p className="text-sm leading-relaxed" style={{ color: "#ccc3d8" }}>
        &ldquo;{tip}&rdquo;
      </p>

      <Link
        href="/coach"
        className="text-xs font-medium w-fit px-3 py-1.5 rounded-full transition-opacity hover:opacity-80"
        style={{ background: "#7c3aed33", color: "#d2bbff" }}
      >
        Parler au coach →
      </Link>
    </div>
  );
}
