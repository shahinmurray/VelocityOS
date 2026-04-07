"use client";

export function RouteGuard({ children }: { children: React.ReactNode }) {
  return (
    <>
      <div className="bg-surface-elevated px-4 py-2 text-center text-xs text-text-secondary">
        This is a prototype. Your progress lives in this browser session.
      </div>
      {children}
    </>
  );
}
