import { forwardRef } from "react";
import { fieldControlClass } from "@/components/ui/fieldStyles";
import { cn } from "@/lib/utils";

const Textarea = forwardRef(function Textarea({ className, dark = false, ...props }, ref) {
  return (
    <textarea
      ref={ref}
      className={cn(fieldControlClass({ dark }), "min-h-[110px] resize-y", className)}
      {...props}
    />
  );
});

export default Textarea;
