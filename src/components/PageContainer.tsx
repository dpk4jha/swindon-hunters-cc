import type { ReactNode } from "react";

export function PageContainer({ title, intro, children }: { title: string; intro?: string; children?: ReactNode }) {
  return (
    <main id="main" className="mx-auto max-w-5xl px-4 py-10">
      <h1 className="text-3xl font-bold sm:text-4xl">{title}</h1>
      {intro ? <p className="mt-4 max-w-2xl text-lg">{intro}</p> : null}
      <div className="mt-8 space-y-6">{children}</div>
    </main>
  );
}
