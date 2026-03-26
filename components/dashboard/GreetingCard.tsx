interface Props {
  userName?: string | null;
  date: string;
}

export default function GreetingCard({ userName, date }: Props) {
  const greeting = () => {
    const h = new Date().getHours();
    if (h < 12) return "Bonjour";
    if (h < 18) return "Bon après-midi";
    return "Bonsoir";
  };

  return (
    <div>
      <p className="text-sm capitalize mb-1" style={{ color: "#958da1" }}>
        {date}
      </p>
      <h1
        className="text-2xl font-bold"
        style={{ fontFamily: "Manrope, sans-serif", color: "#e5e2e1" }}
      >
        {greeting()}{userName ? `, ${userName.split(" ")[0]}` : ""} 👋
      </h1>
      <p className="mt-1 text-sm" style={{ color: "#ccc3d8" }}>
        Prêt à construire ta discipline aujourd&apos;hui ?
      </p>
    </div>
  );
}
