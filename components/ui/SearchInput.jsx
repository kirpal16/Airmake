"use client";

import { forwardRef } from "react";
import { Search } from "lucide-react";
import Input from "@/components/ui/Input";
import { cn } from "@/lib/utils";

const SearchInput = forwardRef(function SearchInput(
  { className, inputClassName, dark = false, ...props },
  ref
) {
  return (
    <div className={cn("relative", className)}>
      <Search
        className={cn(
          "pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2",
          dark ? "text-silver/70" : "text-muted"
        )}
      />
      <Input
        ref={ref}
        type="search"
        dark={dark}
        className={cn("pl-9", inputClassName)}
        {...props}
      />
    </div>
  );
});

export default SearchInput;
