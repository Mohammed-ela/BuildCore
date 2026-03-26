interface Props {
  onSelect: (prompt: string) => void;
  disabled?: boolean;
}

const prompts = [
  "Plan ma journée",
  "Motiver-moi",
  "Conseils nutrition",
  "Analyse mes habitudes",
  "Séance d'entraînement",
  "Gestion du stress",
];

export default function QuickPrompts({ onSelect, disabled }: Props) {
  return (
    <div className="flex flex-wrap gap-2">
      {prompts.map((p) => (
        <button
          key={p}
          onClick={() => onSelect(p)}
          disabled={disabled}
          className="px-3 py-1.5 rounded-full text-sm font-medium transition-opacity hover:opacity-80 disabled:opacity-40"
          style={{ background: "#2a2a2a", border: "1px solid #4a4455", color: "#ccc3d8" }}
        >
          {p}
        </button>
      ))}
    </div>
  );
}
