// Architecture drawings. Red pencil marks the parts Lasitha built or led.
// Every fact here comes from the linked repository's README or the CV.
import { districtPath, districts, MAP_H, MAP_W } from "@/data/sri-lanka";
import type { DiagramId } from "@/types";
import { Drawing } from "./Drawing";

type P = { a: number; t?: number; mine?: boolean };
const v = (a: number, t = 0.12) => ({ "--a": a, "--t": t }) as React.CSSProperties;

function Box({ x, y, w, h, label, sub, a, t, mine }: P & { x: number; y: number; w: number; h: number; label: string; sub?: string }) {
  return (
    <>
      <rect pathLength={1} x={x} y={y} width={w} height={h} className={mine ? "ink mine" : "ink"} style={v(a, t)} />
      <text x={x + w / 2} y={y + h / 2 + (sub ? -4 : 6)} textAnchor="middle" className={mine ? "fade pencil" : "fade"} style={v(a + 0.06, 0.06)}>
        {label}
      </text>
      {sub ? (
        <text x={x + w / 2} y={y + h / 2 + 17} textAnchor="middle" className="fade note" style={v(a + 0.08, 0.06)}>
          {sub}
        </text>
      ) : null}
    </>
  );
}

function Cyl({ x, y, w = 46, h = 44, a, mine }: P & { x: number; y: number; w?: number; h?: number }) {
  const r = 8;
  return <path pathLength={1} d={`M${x} ${y + r}a${w / 2} ${r} 0 1 0 ${w} 0a${w / 2} ${r} 0 1 0 ${-w} 0v${h - 2 * r}a${w / 2} ${r} 0 0 0 ${w} 0v${-(h - 2 * r)}`} className={mine ? "ink mine" : "ink"} style={v(a)} />;
}

function Line({ d, a, t = 0.08, mine }: P & { d: string }) {
  return <path pathLength={1} d={d} className={mine ? "ink mine" : "ink"} style={v(a, t)} />;
}

function Tip({ x, y, dir = "r", a, mine }: P & { x: number; y: number; dir?: "r" | "l" | "d" | "u" }) {
  const rot = { r: 0, d: 90, l: 180, u: 270 }[dir];
  return <path d="M-10 -5L0 0L-10 5z" transform={`translate(${x} ${y}) rotate(${rot})`} className="fade" style={{ ...v(a, 0.03), fill: mine ? "var(--pencil)" : "var(--fg)" }} />;
}

function Packet({ path, dur, begin = 0 }: { path: string; dur: number; begin?: number }) {
  return (
    <circle r="5" className="packet">
      <animateMotion path={path} dur={`${dur}s`} begin={`${begin}s`} repeatCount="indefinite" />
    </circle>
  );
}

function Note({ x, y, children, a, anchor = "start", mine }: P & { x: number; y: number; children: React.ReactNode; anchor?: "start" | "middle" | "end" }) {
  return (
    <text x={x} y={y} textAnchor={anchor} className={mine ? "fade note pencil" : "fade note"} style={v(a, 0.06)}>
      {children}
    </text>
  );
}

function Mesh() {
  const svc = ["User", "Task", "Notify", "Reporting"];
  return (
    <Drawing viewBox="0 0 520 480" label="Architecture: browser to API gateway with headers, CORS and rate limiting, then user, task, notification and reporting services, each with its own database, on Azure. The gateway and reporting are marked as Lasitha's part." className="aspect-[520/480]">
      <rect x="124" y="30" width="390" height="430" className="fade" style={{ ...v(0.02, 0.1), fill: "none", stroke: "var(--dim)", strokeDasharray: "8 6" }} />
      <Note x={506} y={22} anchor="end" a={0.05}>Azure Container Apps</Note>
      <Box x={4} y={210} w={92} h={60} label="Browser" a={0.02} />
      <Line d="M96 240H146" a={0.14} />
      <Tip x={148} y={240} a={0.2} />
      <Box x={148} y={120} w={120} h={240} label="" a={0.18} t={0.2} mine />
      <text x="208" y="152" textAnchor="middle" className="fade pencil" style={v(0.3, 0.06)}>Gateway</text>
      {["Helmet", "CORS", "Rate limit"].map((n, i) => (
        <Box key={n} x={160} y={172 + i * 60} w={96} h={44} label={n} a={0.32 + i * 0.05} mine />
      ))}
      {svc.map((n, i) => {
        const y = 56 + i * 104;
        const mine = n === "Reporting";
        return (
          <g key={n}>
            <Line d={`M268 240H300V${y + 32}H330`} a={0.5 + i * 0.05} mine={mine} />
            <Tip x={332} y={y + 32} a={0.58 + i * 0.05} mine={mine} />
            <Box x={332} y={y} w={98} h={64} label={n} a={0.56 + i * 0.05} mine={mine} />
            <Line d={`M430 ${y + 32}H456`} a={0.68 + i * 0.05} mine={mine} />
            <Cyl x={456} y={y + 10} a={0.72 + i * 0.05} mine={mine} />
            <Packet path={`M96 240H300V${y + 32}H452`} dur={3.2} begin={i * 0.8} />
          </g>
        );
      })}
    </Drawing>
  );
}

function Cascade() {
  const st: [string, string][] = [["YOLOv8s", "detect"], ["ViT-B/16", "classify"], ["ResNet50", "outline lesions"]];
  const other = ["Body condition", "Geospatial", "Outbreak risk"];
  return (
    <Drawing viewBox="0 0 520 480" label="Research pipeline: a cattle photograph passes through YOLOv8s, ViT-B/16 and a ResNet50 mask head to veterinary review. Teammates' body condition, geospatial and outbreak-risk modules also feed the review. The image pipeline is marked as Lasitha's part." className="aspect-[520/480]">
      <Box x={6} y={30} w={130} h={70} label="Photograph" a={0.02} />
      <Line d="M71 100V142" a={0.12} mine />
      <Tip x={71} y={142} dir="d" a={0.18} mine />
      <rect x="-10" y="130" width="262" height="316" className="fade" style={{ ...v(0.14, 0.1), fill: "none", stroke: "var(--pencil)", strokeDasharray: "8 6" }} />
      <Note x={250} y={122} anchor="end" a={0.2} mine>Smart Diagnostics</Note>
      {st.map(([n, s], i) => (
        <g key={n}>
          <Box x={6} y={144 + i * 102} w={130} h={72} label={n} sub={s} a={0.2 + i * 0.13} mine />
          {i < 2 ? (
            <>
              <Line d={`M71 ${216 + i * 102}V${244 + i * 102}`} a={0.29 + i * 0.13} t={0.05} mine />
              <Tip x={71} y={245 + i * 102} dir="d" a={0.33 + i * 0.13} mine />
            </>
          ) : null}
        </g>
      ))}
      {/* what each stage produces */}
      <rect pathLength={1} x="164" y="150" width="70" height="56" className="ink" style={v(0.3)} />
      <rect pathLength={1} x="180" y="164" width="30" height="28" className="ink mine" style={v(0.36)} />
      {[46, 24, 12].map((w, i) => (
        <path key={w} pathLength={1} d={`M166 ${262 + i * 18}h${w + 18}`} className="ink mine" style={{ ...v(0.46 + i * 0.03, 0.06), strokeWidth: 7 }} />
      ))}
      <path pathLength={1} d="M170 398c-6-26 18-40 34-34s34 10 28 32-22 24-34 18-24 2-28-16z" className="ink mine" style={v(0.6, 0.12)} />
      <Line d="M136 384H308V262" a={0.62} t={0.12} mine />
      <Tip x={308} y={260} dir="u" a={0.74} mine />
      <Box x={278} y={176} w={96} h={84} label="Vet" sub="reviews" a={0.72} />
      <Line d="M374 218H420" a={0.8} />
      <Tip x={422} y={218} a={0.86} />
      <Box x={422} y={184} w={96} h={68} label="Record" a={0.84} />
      {other.map((n, i) => (
        <g key={n}>
          <Box x={372} y={300 + i * 56} w={146} h={42} label={n} a={0.56 + i * 0.05} />
          <Line d={`M372 ${321 + i * 56}H344V262`} a={0.7 + i * 0.04} />
        </g>
      ))}
      <Tip x={344} y={260} dir="u" a={0.84} />
      <Packet path="M136 384H308V262" dur={2.6} />
      <Packet path="M374 218H420" dur={1.6} begin={1} />
    </Drawing>
  );
}

function Solar() {
  return (
    <Drawing viewBox="0 0 520 480" label="Architecture: React web application and Kotlin Android application call one C# Web API that owns the seven-day and twelve-hour rules, backed by MongoDB. Android keeps local data in SQLite. The operator dashboard and QR verification are marked as Lasitha's part." className="aspect-[520/480]">
      <Box x={6} y={20} w={214} h={150} label="" a={0.02} t={0.14} />
      <Note x={18} y={46} a={0.1}>Web, React</Note>
      <Box x={24} y={66} w={178} h={84} label="Operator" sub="dashboard" a={0.16} mine />
      <Box x={300} y={20} w={214} h={150} label="" a={0.1} t={0.14} />
      <Note x={312} y={46} a={0.18}>Android, Kotlin</Note>
      <Box x={318} y={66} w={96} h={84} label="QR scan" a={0.24} mine />
      <Cyl x={440} y={80} w={54} h={58} a={0.28} />
      <Note x={467} y={160} anchor="middle" a={0.34}>SQLite</Note>
      <Line d="M113 150V232" a={0.36} mine />
      <Tip x={113} y={234} dir="d" a={0.43} mine />
      <Line d="M366 150V232" a={0.4} mine />
      <Tip x={366} y={234} dir="d" a={0.47} mine />
      <Note x={124} y={206} a={0.42}>REST</Note>
      <Box x={6} y={234} w={508} h={124} label="" a={0.46} t={0.2} />
      <Note x={20} y={260} a={0.6}>C# Web API</Note>
      <Box x={24} y={276} w={142} h={64} label="7-day rule" a={0.62} />
      <Box x={184} y={276} w={142} h={64} label="12-hour rule" a={0.67} />
      <Box x={344} y={276} w={152} h={64} label="Verify transfer" a={0.72} mine />
      <Line d="M260 358V398" a={0.8} />
      <Tip x={260} y={400} dir="d" a={0.86} />
      <Cyl x={216} y={400} w={88} h={66} a={0.86} />
      <Note x={318} y={440} a={0.92}>MongoDB</Note>
      <Packet path="M366 150V234" dur={1.8} />
      <Packet path="M260 358V400" dur={1.4} begin={1} />
      <Packet path="M113 150V234" dur={1.8} begin={0.9} />
    </Drawing>
  );
}

function Records() {
  return (
    <Drawing viewBox="0 0 520 480" label="Data model: three roles, administrator, field veterinarian and district veterinarian, work with farms, animals and disease records, which feed the map, dashboards and reports. The whole system is marked as Lasitha's part." className="aspect-[520/480]">
      {["Admin", "Field vet", "District vet"].map((n, i) => (
        <g key={n}>
          <circle pathLength={1} cx={60} cy={66 + i * 120} r="18" className="ink mine" style={v(0.04 + i * 0.05)} />
          <path pathLength={1} d={`M28 ${124 + i * 120}c0-44 64-44 64 0`} className="ink mine" style={v(0.08 + i * 0.05)} />
          <Note x={60} y={146 + i * 120} anchor="middle" a={0.14 + i * 0.05}>{n}</Note>
        </g>
      ))}
      <Line d="M104 100H140V340H104M104 220H176" a={0.28} t={0.14} mine />
      <Tip x={178} y={220} a={0.4} mine />
      {(["Farm", "Animal", "Disease"] as const).map((n, i) => (
        <g key={n}>
          <rect pathLength={1} x={180} y={30 + i * 140} width={138} height={100} className="ink mine" style={v(0.36 + i * 0.1, 0.12)} />
          <path pathLength={1} d={`M180 ${64 + i * 140}h138`} className="ink mine" style={v(0.42 + i * 0.1, 0.05)} />
          <text x={249} y={54 + i * 140} textAnchor="middle" className="fade pencil" style={v(0.42 + i * 0.1, 0.06)}>{n}</text>
          <Note x={192} y={88 + i * 140} a={0.45 + i * 0.1}>{["GPS position", "Type", "By animal type"][i]}</Note>
          <Note x={192} y={114 + i * 140} a={0.47 + i * 0.1}>{["Farmer", "Farm", "Reported on"][i]}</Note>
          {i < 2 ? (
            <>
              <Line d={`M249 ${130 + i * 140}v40M240 ${170 + i * 140}l9-14l9 14`} a={0.48 + i * 0.1} mine />
            </>
          ) : null}
        </g>
      ))}
      <Line d="M318 360H356V92H384M356 226H384M356 360H384" a={0.7} t={0.14} mine />
      {["District map", "Dashboards", "Reports"].map((n, i) => (
        <g key={n}>
          <Tip x={384} y={92 + i * 134} a={0.82 + i * 0.02} mine />
          <Box x={384} y={60 + i * 134} w={132} h={64} label={n} a={0.8 + i * 0.04} mine />
        </g>
      ))}
      <Packet path="M104 220H178" dur={2} />
      <Packet path="M318 360H356V92H384" dur={2.6} />
      <Packet path="M318 360H356V226H384" dur={2.6} begin={1.3} />
    </Drawing>
  );
}

function Agents() {
  const at: [number, number, string, string][] = [
    [6, 30, "Profile", "Parser"],
    [364, 30, "Market", "Scout"],
    [364, 340, "Tech", "Evaluator"],
    [6, 340, "Recruitment", "Lead"],
  ];
  const path = ["M156 82H364", "M440 134V340", "M364 392H156", "M81 340V134"];
  return (
    <Drawing viewBox="0 0 520 480" label="Workflow: Profile Parser, Market Scout, Tech Evaluator and Recruitment Lead run in order around one shared state. The Tech Evaluator and its question bank tool are marked as Lasitha's part." className="aspect-[520/480]">
      {at.map(([x, y, n, s], i) => (
        <g key={s}>
          <rect pathLength={1} x={x} y={y} width={150} height={104} className={i === 2 ? "ink mine" : "ink"} style={v(0.02 + i * 0.16)} />
          <text x={x + 75} y={y + 46} textAnchor="middle" className={i === 2 ? "fade pencil" : "fade"} style={v(0.1 + i * 0.16, 0.05)}>{n}</text>
          <text x={x + 75} y={y + 70} textAnchor="middle" className={i === 2 ? "fade pencil" : "fade"} style={v(0.1 + i * 0.16, 0.05)}>{s}</text>
          {i < 3 ? (
            <>
              <Line d={path[i]} a={0.12 + i * 0.16} mine={i === 1 || i === 2} />
              <Tip x={[364, 440, 156][i]} y={[82, 340, 392][i]} dir={(["r", "d", "l"] as const)[i]} a={0.19 + i * 0.16} mine={i === 1 || i === 2} />
            </>
          ) : null}
        </g>
      ))}
      <circle pathLength={1} cx="260" cy="237" r="74" className="ink" style={v(0.6, 0.16)} />
      <circle pathLength={1} cx="260" cy="237" r="66" className="ink" style={v(0.64, 0.16)} />
      <text x="260" y="232" textAnchor="middle" className="fade" style={v(0.72, 0.06)}>Shared</text>
      <text x="260" y="256" textAnchor="middle" className="fade" style={v(0.72, 0.06)}>state</text>
      {["M132 134L206 187", "M388 134L314 187", "M132 340L206 287"].map((d, i) => (
        <Line key={d} d={d} a={0.74 + i * 0.03} />
      ))}
      <Line d="M388 340L314 287" a={0.83} mine />
      <Note x={439} y={466} anchor="middle" a={0.9} mine>QuestionBankTool</Note>
      <Note x={260} y={70} anchor="middle" a={0.86}>LangGraph, local models</Note>
      <Packet path="M156 82H364" dur={2} />
      <Packet path="M440 134V340" dur={2} begin={0.7} />
      <Packet path="M364 392H156" dur={2} begin={1.4} />
    </Drawing>
  );
}

/** Hero drawing: the 25 districts, with a leader line to where the internship happened. */
export function IslandDrawing({ className }: { className?: string }) {
  const kandy = districts.find((d) => d.name === "Kandy")!.c;
  const [x, y] = [kandy[0] - 4, kandy[1] + 8];
  return (
    <Drawing intro viewBox={`-60 -20 ${MAP_W + 150} ${MAP_H + 40}`} label="Line drawing of Sri Lanka's 25 districts with a marker at the University of Peradeniya" className={className}>
      {districts.map((d, i) => (
        <path key={d.name} pathLength={1} d={districtPath(d)} className="ink [pointer-events:all] transition-[fill] duration-300 hover:fill-signal/25" style={{ ...v((i / 25) * 0.6, 0.35), strokeWidth: 1.5, strokeLinejoin: "round" }}>
          <title>{d.name}</title>
        </path>
      ))}
      {/* dimension line for the island's length */}
      <path pathLength={1} d={`M-34 4V${MAP_H - 4}`} className="ink" style={v(0.7, 0.2)} />
      <path pathLength={1} d={`M-46 4h24M-46 ${MAP_H - 4}h24`} className="ink" style={v(0.66, 0.1)} />
      <circle pathLength={1} cx={x} cy={y} r="20" className="ink mine" style={v(0.78, 0.12)} />
      <circle pathLength={1} cx={x} cy={y} r="4" className="ink mine" style={v(0.74, 0.06)} />
      <path pathLength={1} d={`M${x + 14} ${y - 14}L${x + 104} ${y - 246}H${x + 262}`} className="ink mine" style={v(0.82, 0.12)} />
      <g className="fade" style={v(0.9, 0.08)}>
        <text x={x + 124} y={y - 282} className="pencil" style={{ fontSize: 21 }}>University</text>
        <text x={x + 124} y={y - 257} className="pencil" style={{ fontSize: 21 }}>of Peradeniya</text>
      </g>
    </Drawing>
  );
}

const map: Record<DiagramId, () => React.JSX.Element> = { mesh: Mesh, cascade: Cascade, solar: Solar, records: Records, agents: Agents };

export function Diagram({ id }: { id: DiagramId }) {
  const D = map[id];
  return <D />;
}
