"use client";

import Link from "next/link";
import { portfolio } from "@/content/portfolio";
import { toPublicPortfolio } from "@/content/publicPortfolio";
import { JsonDocument } from "./JsonDocument";

export function JsonPortfolio() {
  const publicPortfolio = toPublicPortfolio(portfolio);

  return (
    <div className="min-h-screen bg-retro-black px-4 py-6 text-green-crt sm:px-8">
      <div className="mx-auto max-w-4xl rounded border-2 border-retro-gray bg-[#101510] p-4 shadow-crt sm:p-6">
        <div className="mb-4 flex items-center justify-between border-b border-green-crt/40 pb-3 font-mono text-xs">
          <span>mckade-picken.json</span>
          <Link className="focus-ring text-monitor-amber underline" href="/">
            Home
          </Link>
        </div>
        <JsonDocument value={publicPortfolio} />
        <div className="mt-6 border-t border-green-crt/40 pt-4 font-mono text-xs text-monitor-amber">
          <p>Links</p>
          <div className="mt-2 flex flex-wrap gap-4">
            <Link className="focus-ring underline" href="/about">About</Link>
            <Link className="focus-ring underline" href="/projects">Projects</Link>
            <Link className="focus-ring underline" href="/resume">Resume</Link>
            <Link className="focus-ring underline" href="/contact">Contact</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
