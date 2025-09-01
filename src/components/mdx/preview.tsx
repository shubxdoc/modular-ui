"use client";

import { Button } from "@/components/ui/button";
import { copyComponent } from "@/lib/action";
import { cn } from "@/lib/utils";
import { CheckCheck, Copy, Terminal } from "lucide-react";
import {
  useActionState,
  useEffect,
  useRef,
  useState,
  useTransition,
} from "react";

export default function Preview({
  link,
  prePath,
  isBlock = false,
}: {
  link: string;
  prePath: string;
  isBlock?: boolean;
}) {
  const [isPending, startTransition] = useTransition();
  const [state, formAction] = useActionState(copyComponent, {
    error: "",
    content: "",
    success: false,
  });
  const [showLoginDialog, setShowLoginDialog] = useState(false);
  const [isCopied, setIsCopied] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isTerminalCopied, setIsTerminalCopied] = useState(false);

  const handleCopyClick = async () => {
    const [folder, filename] = link.split("/");

    startTransition(async () => {
      const formData = new FormData();
      formData.append("folder", folder);
      formData.append("fileName", filename);

      formAction(formData);
    });
  };

  const getFileName = () => {
    const [folder, filename] = link.split("/");
    return filename ? filename : folder;
  };

  const handleTerminalClick = () => {
    const [folder, filename] = link.split("/");
    const COPY = `pnpm dlx shadcn@latest add ${prePath}/r/${
      filename ? filename : folder
    }.json`;
    navigator.clipboard.writeText(COPY);
    setIsTerminalCopied(true);
    setTimeout(() => {
      setIsTerminalCopied(false);
    }, 1000);
  };

  const openInV0 = () => {
    const [folder, filename] = link.split("/");

    return filename ? filename : folder;
  };

  useEffect(() => {
    if (state.error) {
      setShowLoginDialog(true);
    }
    if (state.success && state.content) {
      setIsCopied(true);
      navigator.clipboard.writeText(state.content);

      setTimeout(() => {
        setIsCopied(false);
      }, 2000);
    }
  }, [state]);

  const terminalButtonRef = useRef<HTMLButtonElement>(null);
  const copyButtonRef = useRef<HTMLButtonElement>(null);

  return (
    <>
      <div
        className={cn("relative mt-4", "rounded-xl p-3")}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div className="relative flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2">
            <Button
              ref={terminalButtonRef}
              onClick={handleTerminalClick}
              variant="ghost"
              size="sm"
              className={cn(
                "relative overflow-hidden",
                "h-7 px-3 text-xs font-medium",
                "transition-all duration-200",
                "group flex items-center gap-1",
                "rounded-lg",
                "shadow-none"
              )}
            >
              {isTerminalCopied ? (
                <>
                  <CheckCheck className="h-3.5 w-3.5" />
                </>
              ) : (
                <Terminal
                  className={cn(
                    "h-3.5 w-3.5",
                    "transition-all duration-200",
                    "group-hover:rotate-12"
                  )}
                />
              )}
              <span>pnpm dlx shadcn add {getFileName()}</span>
            </Button>

            {!isBlock && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleCopyClick();
                }}
              >
                <Button
                  ref={copyButtonRef}
                  type="submit"
                  variant="ghost"
                  size="sm"
                  disabled={isPending}
                  className={cn(
                    "relative overflow-hidden",
                    "h-7 px-3 text-xs font-medium",
                    "transition-all duration-200",
                    "group flex items-center gap-1",
                    "rounded-lg",
                    "shadow-none"
                  )}
                >
                  {isCopied ? (
                    <>
                      <CheckCheck className="h-3.5 w-3.5" />
                    </>
                  ) : (
                    <Copy
                      className={cn(
                        "h-3.5 w-3.5",
                        "transition-all duration-200",
                        "group-hover:rotate-12"
                      )}
                    />
                  )}
                  <span>Copy</span>
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
