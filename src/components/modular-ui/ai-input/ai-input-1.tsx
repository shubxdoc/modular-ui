"use client";

import { Textarea } from "@/components/ui/textarea";
import { useAutoResizeTextarea } from "@/hooks/use-auto-resize-textarea";
import { cn } from "@/lib/utils";
import { CornerRightUp, Mic } from "lucide-react";
import { useState } from "react";

export default function AIInput_01() {
  const { textareaRef, adjustHeight } = useAutoResizeTextarea({
    minHeight: 52,
    maxHeight: 200,
  });

  const [inputVal, setInputVal] = useState("");

  const handleReset = () => {
    setInputVal("");
    adjustHeight(true);
  };

  return (
    <div className="w-full py-4">
      <div className="relative max-w-xl w-full mx-auto">
        <Textarea
          id="ai-input-01"
          ref={textareaRef}
          onChange={(e) => {
            setInputVal(e.target.value);
            adjustHeight();
          }}
          onKeyDown={(e) => {
            if (e.key == "Enter" && !e.shiftKey) {
              e.preventDefault();
              handleReset();
            }
          }}
          placeholder="Type your message here"
          className={cn(
            "max-w-xl rounded-3xl pl-6 pr-16 border-none ring-border text-wrap overflow-y-auto resize-none focus-visible:ring-0 focus-visible:ring-offset-0 transition-[height] duration-100 ease-out leading-[1.2] py-[16px] min-h-[52px] max-h-[200px]"
          )}
        />

        <div
          className={cn(
            "absolute top-1/2 -translate-y-1/2 rounded-xl bg-black/5 dark:bg-white/5 py-1 px-1 transition-all duration-200",
            inputVal ? "right-10" : "right-3"
          )}
        >
          <Mic className="w-4 h-4 text-black/70 dark:text-white/70" />
        </div>

        <button
          onClick={handleReset}
          type="button"
          className={cn(
            "absolute top-1/2 -translate-y-1/2 rounded-xl bg-black/5 dark:bg-white/5 py-1 px-1 transition-all duration-700",
            inputVal ? "block right-3 animate-in cursor-pointer" : "hidden"
          )}
        >
          <CornerRightUp className="w-4 h-4 text-black/70 dark:text-white/70 transition-opacity duration-700" />
        </button>
      </div>
    </div>
  );
}
