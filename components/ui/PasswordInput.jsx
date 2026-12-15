"use client";

import { forwardRef, useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { fieldControlClass } from "@/components/ui/fieldStyles";
import { cn } from "@/lib/utils";

const PasswordInput = forwardRef(function PasswordInput(
  { className, dark = false, ...props },
  ref
) {
  const [visible, setVisible] = useState(false);

  return (
    <div className="relative">
      <input
        ref={ref}
        type={visible ? "text" : "password"}
        className={fieldControlClass({
          dark,
          className: cn("pr-11", className),
        })}
        {...props}
      />
      <button
        type="button"
        tabIndex={-1}
        aria-label={visible ? "Hide password" : "Show password"}
        onClick={() => setVisible((v) => !v)}
        className={cn(
          "absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1.5 transition",
          dark
            ? "text-silver hover:bg-white/10 hover:text-white"
            : "text-muted hover:bg-slate-100 hover:text-ink"
        )}
      >
        {visible ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
      </button>
    </div>
  );
});

export default PasswordInput;
