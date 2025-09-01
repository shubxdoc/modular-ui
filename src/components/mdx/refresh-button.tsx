"use client";

import * as React from "react";
import { RefreshCw } from "lucide-react";

interface RefreshButtonProps {
  onRefresh: () => void;
}

export function RefreshButton({ onRefresh }: RefreshButtonProps) {
  return (
    <button
      type="button"
      onClick={onRefresh}
      className="absolute top-5 right-3 p-2 rounded-lg transition-colors z-10 flex items-center gap-2 h-7 px-3"
      aria-label="Refresh preview"
    >
      <RefreshCw
        className="transition-transform active:rotate-180 duration-300"
        size={16}
      />
    </button>
  );
}
