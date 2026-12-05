import {
  BrainCircuit,
  Cpu,
  Database,
  Flame,
  FlaskConical,
  Layers,
  Sparkles,
  Terminal,
} from "lucide-react";
import type { ToolItem } from "@/data/portfolio";

export function ToolMonochromeIcon({
  iconKey,
}: {
  iconKey: ToolItem["iconKey"];
}) {
  const cls = "h-4 w-4 shrink-0 text-[#E01B24]";

  switch (iconKey) {
    case "python":
      return <Terminal className={cls} strokeWidth={1.6} />;
    case "pytorch":
      return <Flame className={cls} strokeWidth={1.6} />;
    case "tensorflow":
      return <Layers className={cls} strokeWidth={1.6} />;
    case "sklearn":
      return <BrainCircuit className={cls} strokeWidth={1.6} />;
    case "flask":
      return <FlaskConical className={cls} strokeWidth={1.6} />;
    case "streamlit":
      return <Sparkles className={cls} strokeWidth={1.6} />;
    case "arduino":
      return <Cpu className={cls} strokeWidth={1.6} />;
    case "mysql":
      return <Database className={cls} strokeWidth={1.6} />;
  }
}
