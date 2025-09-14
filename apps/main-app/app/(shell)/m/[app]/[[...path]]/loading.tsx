export default function Loading() {
  return (
    <div className="grid h-[calc(100vh-var(--navbar-height))] place-items-center">
      <div className="animate-spin rounded-full border-4 border-muted border-t-primary size-10" />
      Loadin...
    </div>
  );
}
