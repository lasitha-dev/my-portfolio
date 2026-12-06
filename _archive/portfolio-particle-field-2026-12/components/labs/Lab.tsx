"use client";

import dynamic from "next/dynamic";
import type { LabId } from "@/types";

const loading = () => <div className="min-h-96" />;

const labs = {
  gateway: dynamic(() => import("./GatewayLab"), { ssr: false, loading }),
  cascade: dynamic(() => import("./CascadeLab"), { ssr: false, loading }),
  reservation: dynamic(() => import("./ReservationLab"), { ssr: false, loading }),
  outbreak: dynamic(() => import("./OutbreakLab"), { ssr: false, loading }),
  swarm: dynamic(() => import("./SwarmLab"), { ssr: false, loading }),
};

export function Lab({ id }: { id: LabId }) {
  const C = labs[id];
  return <C />;
}
