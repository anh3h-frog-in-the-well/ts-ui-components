"use client";

import { useEffect, useState } from "react";

export interface LeftNavigationSection {
  id: string;
  label: string;
}

export interface LeftNavigationProps {
  sections: readonly LeftNavigationSection[];
}

export function LeftNavigation({
  sections,
}: LeftNavigationProps) {
  const [activeSection, setActiveSection] = useState<string | null>(
    sections[0]?.id ?? null,
  );

  useEffect(() => {
    const sectionElements = sections
      .map(({ id }) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null);
    let observer: IntersectionObserver | null = null;

    function observeSections() {
      observer?.disconnect();

      const viewportHeight = Math.max(window.innerHeight, 1);
      const activationPoint = Math.min(
        Math.round(viewportHeight / 3),
        viewportHeight - 1,
      );
      const bottomMargin = viewportHeight - activationPoint - 1;

      observer = new IntersectionObserver(
        (entries) => {
          const intersectingSection = entries.find(
            (entry) => entry.isIntersecting,
          );
          if (intersectingSection) {
            setActiveSection(intersectingSection.target.id);
          }
        },
        {
          rootMargin: `-${activationPoint}px 0px -${bottomMargin}px 0px`,
          threshold: 0,
        },
      );

      sectionElements.forEach((section) => observer?.observe(section));
    }

    observeSections();
    window.addEventListener("resize", observeSections);

    return () => {
      window.removeEventListener("resize", observeSections);
      observer?.disconnect();
    };
  }, [sections]);

  return (
    <aside className="md:sticky md:top-8 md:self-start">
      <nav
        aria-label="Showcase sections"
        className="rounded-xl border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-900"
      >
        <ul className="flex gap-1 overflow-x-auto pb-1 md:flex-col md:overflow-visible md:pb-0">
          {sections.map(({ id, label }) => {
            const isActive = activeSection === id;

            return (
              <li key={id}>
                <a
                  aria-current={isActive ? "location" : undefined}
                  className={`block whitespace-nowrap rounded-md px-3 py-2 text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 dark:focus-visible:ring-slate-100 ${
                    isActive
                      ? "bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-950"
                      : "text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
                  }`}
                  href={`#${id}`}
                >
                  {label}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
}
