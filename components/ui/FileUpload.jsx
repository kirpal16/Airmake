"use client";

import { useRef, useState } from "react";
import { FileText, ImageIcon, Trash2, Upload } from "lucide-react";
import IconButton from "@/components/ui/IconButton";
import { cn } from "@/lib/utils";

export default function FileUpload({
  name,
  accept,
  label = "Upload file",
  hint,
  dark = false,
  className,
  onChange,
}) {
  const inputRef = useRef(null);
  const [file, setFile] = useState(null);

  function handleChange(e) {
    const next = e.target.files?.[0] || null;
    setFile(next);
    onChange?.(next);
  }

  function clear() {
    setFile(null);
    if (inputRef.current) inputRef.current.value = "";
    onChange?.(null);
  }

  const isImage = file?.type?.startsWith("image/");

  return (
    <div className={cn("space-y-2", className)}>
      <div
        className={cn(
          "flex flex-wrap items-center justify-between gap-3 rounded-xl border border-dashed px-4 py-4",
          dark ? "border-white/20 bg-carbon/40" : "border-slate-300 bg-slate-50"
        )}
      >
        <div className="flex min-w-0 items-center gap-3">
          <span
            className={cn(
              "inline-flex h-10 w-10 items-center justify-center rounded-lg",
              dark ? "bg-white/10 text-silver" : "bg-white text-muted shadow-sm"
            )}
          >
            <Upload className="h-4 w-4" />
          </span>
          <div className="min-w-0">
            <p className={cn("text-sm font-semibold", dark ? "text-white" : "text-ink")}>
              {label}
            </p>
            {hint ? (
              <p className={cn("text-xs", dark ? "text-silver/70" : "text-muted")}>{hint}</p>
            ) : null}
          </div>
        </div>
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className={cn(
            "rounded-lg px-3 py-2 text-sm font-semibold",
            dark
              ? "border border-white/20 text-white hover:bg-white/10"
              : "border border-slate-200 bg-white text-ink hover:border-crimson/40 hover:text-crimson"
          )}
        >
          Choose file
        </button>
        <input
          ref={inputRef}
          type="file"
          name={name}
          accept={accept}
          className="hidden"
          onChange={handleChange}
        />
      </div>

      {file ? (
        <div
          className={cn(
            "flex items-center gap-3 rounded-xl border px-3 py-2",
            dark ? "border-white/15 bg-carbon" : "border-slate-200 bg-white"
          )}
        >
          {isImage ? (
            <ImageIcon className={cn("h-4 w-4", dark ? "text-silver" : "text-muted")} />
          ) : (
            <FileText className={cn("h-4 w-4", dark ? "text-silver" : "text-muted")} />
          )}
          <p className={cn("min-w-0 flex-1 truncate text-sm", dark ? "text-white" : "text-ink")}>
            {file.name}
          </p>
          <IconButton
            icon={Trash2}
            label="Remove file"
            variant="danger"
            size="sm"
            onClick={clear}
          />
        </div>
      ) : null}
    </div>
  );
}
