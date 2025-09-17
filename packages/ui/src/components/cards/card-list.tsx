"use client";

import { DeleteIcon, Edit } from "lucide-react";
import React from "react";

interface CardProps {
  title: string;
  badgeText?: string;
  badgeColor?: string;
  onEdit?: () => void;
  onDelete?: () => void;
  children?: React.ReactNode;
  className?: string;
}

export default function Card({
  title,
  badgeText,
  badgeColor = "bg-blue-500",
  onEdit,
  onDelete,
  children,
  className = "",
}: CardProps) {
  return (
    <div
      className={`w-96 rounded-xl shadow-md bg-white border border-gray-200 p-4 flex flex-col gap-4 ${className}`}
    >
      {/* العنوان + Badge */}
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-800">{title}</h3>
        {badgeText && (
          <span className={`text-xs text-white px-2 py-1 rounded-full ${badgeColor}`}>
            {badgeText}
          </span>
        )}
      </div>

      {/* المحتوى */}
      <div className="flex-1">{children}</div>

      {/* الأزرار */}
      <div className="flex justify-end gap-3 pt-3 border-t border-gray-100">
        {onEdit && (
          <button
            onClick={onEdit}
            className="px-3 py-1 text-xs text-white bg-yellow-500 rounded hover:bg-yellow-600 transition"
          >
            <Edit/>
          </button>
        )}
        {onDelete && (
          <button
            onClick={onDelete}
            className="px-3 py-1 text-xs text-white bg-red-600 rounded hover:bg-red-700 transition"
          >
            <DeleteIcon/>
          </button>
        )}
      </div>
    </div>
  );
}
