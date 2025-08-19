import type { ReactNode } from "react";

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <section className="grid grid-rows-[20px_1fr_20px] min-h-screen p-8 pb-20 gap-16 sm:p-20 items-center justify-items-center">
      {children}
      <footer className="row-start-3 flex gap-[24px] flex-wrap items-center justify-center" />
    </section>
  );
}
