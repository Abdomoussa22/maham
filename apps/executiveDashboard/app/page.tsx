import React from "react";
import { Button } from "@maham/ui";
export default function Page() {
  return (
    <main className="p-8 space-y-4">
      <h1 className="text-2xl font-semibold">executiveDashboard</h1>
      <div className="flex gap-3 flex-wrap">
        <Button>Default</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="destructive">Destructive</Button>
        <Button variant="outline">Outline</Button>
        <Button variant="link">Link</Button>
        <Button size="sm">Small</Button>
        <Button size="lg">Large</Button>
        <Button size="icon" aria-label="icon only">
          🔘
        </Button>
      </div>
    </main>
  );
}
