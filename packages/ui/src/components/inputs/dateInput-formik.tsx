"use client";
import React, { useState } from "react";
import { useField } from "formik";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Input } from "@/components/ui/input";
import moment from "moment-hijri";

type DateInputFormikProps = {
  name: string;
  label?: string;
  disabled?: boolean;
  className?: string;
  calendar?: "gregorian" | "hijri" | "both";
};

export function DateInputFormik({
  name,
  label,
  disabled = false,
  className = "",
  calendar = "gregorian",
}: DateInputFormikProps) {
  const [field, meta, helpers] = useField(name);
  const [mode, setMode] = useState<"gregorian" | "hijri">(calendar === "hijri" ? "hijri" : "gregorian"));
  const [open, setOpen] = useState(false);

  const handleSelect = (date: Date) => {
    const value = moment(date).format("YYYY-MM-DD");
    helpers.setValue(value);
    setOpen(false);
  };

  const displayValue =
    mode === "hijri" && field.value
      ? moment(field.value, "YYYY-MM-DD").format("iYYYY-iMM-iDD")
      : field.value || "";

  return (
    <div className={`flex flex-col ${className}`}>
      {label && <label htmlFor={name} className="mb-1 text-sm font-medium">{label}</label>}

      <div className="flex items-center gap-2">
        <Popover open={open} onOpenChange={setOpen}>
          <PopoverTrigger asChild>
            <Input
              id={name}
              value={displayValue}
              placeholder={mode === "hijri" ? "YYYY-MM-DD (Hijri)" : "YYYY-MM-DD"}
              disabled={disabled}
              onFocus={() => setOpen(true)}
              onChange={(e) => {
                if (mode === "gregorian") helpers.setValue(e.target.value);
                else helpers.setValue(moment(e.target.value, "iYYYY-iMM-iDD").format("YYYY-MM-DD"));
              }}
              className={meta.touched && meta.error ? "border-red-500" : ""}
            />
          </PopoverTrigger>

          <PopoverContent className="w-auto p-0">
            <Calendar
              mode="single"
              selected={field.value ? new Date(field.value) : undefined}
              onSelect={handleSelect}
            />
          </PopoverContent>
        </Popover>

        {calendar === "both" && (
          <button
            type="button"
            onClick={() => setMode(mode === "gregorian" ? "hijri" : "gregorian")}
            className="px-3 py-2 text-sm rounded bg-gray-200 hover:bg-gray-300"
          >
            {mode === "gregorian" ? "Hijri" : "Gregorian"}
          </button>
        )}
      </div>

      {meta.touched && meta.error && (
        <span className="text-red-500 text-sm mt-1">{meta.error}</span>
      )}
    </div>
  );
}
