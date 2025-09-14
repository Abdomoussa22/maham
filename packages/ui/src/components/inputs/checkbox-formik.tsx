"use client";
import React from "react";
import { useField } from "formik";
import { Checkbox } from "../../../components/ui/checkbox"; // ← مسار Shadcn Checkbox

type CheckboxFormikProps = {
  name: string;
  label: string;
  disabled?: boolean;
  className?: string;
};

export function CheckboxFormik({
  name,
  label,
  disabled = false,
  className = "",
}: CheckboxFormikProps) {
  const [field, meta, helpers] = useField({ name, type: "checkbox" });

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <Checkbox
        id={name}
        disabled={disabled}
        checked={field.value}
        onCheckedChange={(checked) => helpers.setValue(checked)}
      />
      <label htmlFor={name} className="select-none">
        {label}
      </label>
      {meta.touched && meta.error && (
        <div className='text-red-500 text-sm ml-2'>{meta.error}</div>
      )}
    </div>
  );
}
