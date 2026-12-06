import { districtPath, districts, MAP_H, MAP_W } from "@/data/sri-lanka";

export default function StaticMap() {
  return (
    <svg viewBox={`-8 -8 ${MAP_W + 16} ${MAP_H + 16}`} className="mx-auto h-full w-auto max-w-full">
      {districts.map((d) => (
        <path key={d.name} d={districtPath(d)} fill={d.name === "Kandy" ? "var(--signal)" : "var(--panel)"} stroke="var(--data)" strokeWidth="1.2" />
      ))}
    </svg>
  );
}
