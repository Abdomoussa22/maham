"use client";
import React from "react";
import { useField } from "formik";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type Option = {
  label: string;
  value: string | number;
};

type DropdownFormikShadcnProps = {
  name: string;
  label?: string;
  options: Option[];
  placeholder?: string;
  disabled?: boolean;
  className?: string;
};

export function DropdownFormikShadcn({
  name,
  label,
  options,
  placeholder = "اختر...",
  disabled = false,
  className = "",
}: DropdownFormikShadcnProps) {
  const [field, meta, helpers] = useField(name);

  return (
    <div className={`flex flex-col ${className}`}>
      {label && <label className="mb-1 text-sm font-medium">{label}</label>}

      <Select
        onValueChange={(val) => helpers.setValue(val)}
        value={field.value || ""}
        disabled={disabled}
      >
        <SelectTrigger
          className={`border rounded px-3 py-2 focus:ring-2 focus:ring-blue-500 ${
            meta.touched && meta.error ? "border-red-500" : "border-gray-300"
          }`}
        >
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>

        <SelectContent>
          {options.map((opt) => (
            <SelectItem key={opt.value} value={opt.value.toString()}>
              {opt.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      {meta.touched && meta.error && (
        <span className="text-red-500 text-sm mt-1">{meta.error}</span>
      )}
    </div>
  );
}
