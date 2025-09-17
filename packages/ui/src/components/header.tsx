import React from "react";

interface HeaderProps {
  mainTitle: string;
  subTitle?: string;
  className?: string;
}

export default function Header({ mainTitle, subTitle, className = "" }: HeaderProps) {
  return (
    <header className={`flex flex-col items-start gap-1 ${className}`}>
      <h1 className="text-3xl font-bold text-gray-900">{mainTitle}</h1>
      {subTitle && <h5 className="text-base text-gray-600">{subTitle}</h5>}
    </header>
  );
}
