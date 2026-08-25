"use client";

import React, { useState } from "react";
import { Sparkles, X, ExternalLink } from "lucide-react";

export function SiteSprintBanner() {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <div className="bg-slate-900 text-white text-xs font-medium py-2 px-3 sm:px-4 relative border-b border-slate-800 transition-all">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-2 sm:gap-4">
        <div className="flex items-center gap-2 overflow-hidden text-ellipsis whitespace-nowrap min-w-0">
          <span className="inline-flex items-center gap-1 bg-sky-500/20 text-sky-300 border border-sky-500/30 px-2 py-0.5 rounded-full text-[10px] font-semibold tracking-wide uppercase shrink-0">
            <Sparkles className="w-3 h-3 text-sky-400" /> Concept
          </span>
          <span className="text-slate-300 hidden md:inline truncate">
            This is a showcase concept website built to demonstrate modern web design for US dental practices.
          </span>
          <span className="text-slate-300 md:hidden truncate text-[11px] sm:text-xs">
            Northstar Dental Showcase
          </span>
        </div>
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <a
            href="https://sitesprint.demo"
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-400 hover:text-sky-300 transition-colors inline-flex items-center gap-1 text-[10px] sm:text-[11px]"
          >
            <span className="hidden xs:inline">Learn about</span>
            <span>SiteSprint</span>
            <ExternalLink className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
          </a>
          <button
            onClick={() => setVisible(false)}
            aria-label="Dismiss banner"
            className="text-slate-400 hover:text-white p-0.5 rounded focus:outline-none focus:ring-1 focus:ring-sky-400"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
