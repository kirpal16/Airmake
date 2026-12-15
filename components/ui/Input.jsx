import { forwardRef } from "react";
import { fieldControlClass } from "@/components/ui/fieldStyles";

const Input = forwardRef(function Input(
  { className, dark = false, fullWidth = true, ...props },
  ref
) {
  return (
    <input
      ref={ref}
      className={fieldControlClass({ dark, className, fullWidth })}
      {...props}
    />
  );
});

export default Input;
