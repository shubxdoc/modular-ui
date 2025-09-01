"use client";

import { cn } from "@/lib/utils";
import Preview from "./preview";
import { useState } from "react";
import { RefreshButton } from "./refresh-button";

interface PreviewProps {
  children: React.ReactNode;
  className?: string;
  isPremium?: boolean;
  link: string;
  height?: string;
  compact?: boolean;
  comment?: string[];
  isBlock?: boolean;
  isRefresh?: boolean;
}

const prePath =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : "http://localhost:3000");

export function PreviewComponent({
  children,
  className = "",
  link,
  compact = false,
  comment = [],
  isBlock = false,
  isRefresh = false,
}: PreviewProps) {
  const [refreshKey, setRefreshKey] = useState(0);

  const handleRefresh = () => {
    setRefreshKey((prev) => prev + 1);
  };

  return (
    <div className={cn("relative w-full overflow-hidden", className)}>
      <Preview link={link} prePath={prePath} isBlock={isBlock} />

      <div
        className={cn(
          "relative p-4 flex justify-center items-center border rounded-2xl my-4 not-prose",
          compact ? "min-h-[100px]" : "min-h-[400px]",
          isBlock ? "md:p-0" : ""
        )}
      >
        {/* Refresh button overlays the preview */}
        {isRefresh && <RefreshButton onRefresh={handleRefresh} />}

        {/* Key remounts children on refresh */}
        <div
          key={refreshKey}
          className="w-full flex justify-center items-center"
        >
          {children}
        </div>
      </div>

      {comment.length > 0 && (
        <div className="flex flex-wrap gap-3 mt-6">
          {comment.map((text, index) => (
            <div
              key={index}
              className="px-4 py-2 text-sm font-medium bg-chart-4/50 rounded-lg border border-chart-4 shadow-xs hover:bg-chart-4/90 transition-colors"
            >
              {text}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
