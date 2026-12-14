import type { ReactNode } from "react";

export interface SectionProps {
  children: ReactNode;
  id: string;
  intro?: string;
  title: string;
}

/** One chapter of the brand book, linked from the cover navigation. */
export function Section({ children, id, intro, title }: SectionProps) {
  return (
    <section className="section" id={id}>
      <h2>{title}</h2>
      {intro && <p className="intro">{intro}</p>}
      {children}
    </section>
  );
}
