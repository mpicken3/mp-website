"use client";

import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import { JsonPortfolio } from "./JsonPortfolio";

function useMobilePresentation() {
  const [useMobile, setUseMobile] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(max-width: 767px), (pointer: coarse)");
    const update = () => setUseMobile(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  return useMobile;
}

export function ResponsivePortfolioEntry({ desktop }: { desktop: ReactNode }) {
  const useMobile = useMobilePresentation();
  return useMobile ? <JsonPortfolio /> : desktop;
}
