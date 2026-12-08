"use client";

import BootcampEnrollForm from "@/components/bootcamp/BootcampEnrollForm";
import type { Bootcamp } from "@/config/bootcamps";
import { ArrowDown } from "lucide-react";
import type { MouseEvent } from "react";

function scrollToSection(event: MouseEvent<HTMLAnchorElement>, id: string) {
  const target = document.getElementById(id);
  if (!target) return;
  event.preventDefault();
  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  target.scrollIntoView({
    behavior: reduceMotion ? "auto" : "smooth",
    block: "start",
  });
  history.replaceState(null, "", `#${id}`);
}

export default function BootcampView({ bootcamp }: { bootcamp: Bootcamp }) {
  return (
    <div className="mx-auto w-full max-w-4xl px-5 pb-24 pt-32 sm:px-8 md:pt-40">
      {/* Description */}
      <section aria-labelledby="bootcamp-title">
        <p className="mb-4 text-sm font-medium text-zinc-500 dark:text-zinc-400">
          {bootcamp.brandName} · {bootcamp.cohortLabel}
        </p>
        <h1
          id="bootcamp-title"
          className="!mb-6 max-w-3xl text-balance !text-4xl !leading-[1.1] tracking-[-0.03em] text-zinc-950 sm:!text-5xl dark:text-white"
        >
          {bootcamp.title}
        </h1>
        <p className="max-w-2xl text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
          {bootcamp.summary}
        </p>

        <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden border-y border-zinc-200 bg-zinc-200 sm:grid-cols-4 dark:border-white/10 dark:bg-white/10">
          {bootcamp.facts.map((fact) => (
            <div
              key={fact.label}
              className="bg-[#fafafa] px-4 py-5 dark:bg-zinc-950"
            >
              <dt className="text-sm text-zinc-500 dark:text-zinc-400">
                {fact.label}
              </dt>
              <dd className="mt-1 text-lg font-semibold text-zinc-950 sm:text-xl dark:text-white">
                {fact.value}
              </dd>
              {fact.note ? (
                <dd className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                  {fact.note}
                </dd>
              ) : null}
            </div>
          ))}
        </dl>

        <div className="mt-10 flex flex-wrap items-center gap-3">
          <a
            href="#enroll"
            onClick={(e) => scrollToSection(e, "enroll")}
            className="inline-flex h-11 items-center justify-center rounded-lg bg-zinc-950 px-6 text-[15px] font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
          >
            {bootcamp.enrollCta}
          </a>
          <a
            href="#program"
            onClick={(e) => scrollToSection(e, "program")}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-zinc-300 px-6 text-[15px] font-medium text-zinc-800 transition-colors hover:border-zinc-400 hover:bg-zinc-100 dark:border-white/15 dark:text-zinc-200 dark:hover:bg-white/5"
          >
            {bootcamp.programCta}
            <ArrowDown className="size-4" />
          </a>
        </div>
      </section>

      {/* Program */}
      <section
        id="program"
        aria-labelledby="program-title"
        className="scroll-mt-24 pt-24"
      >
        <h2
          id="program-title"
          className="!mb-3 !text-3xl tracking-[-0.02em] text-zinc-950 dark:text-white"
        >
          {bootcamp.programTitle}
        </h2>
        <p className="mb-10 max-w-2xl text-base text-zinc-600 dark:text-zinc-400">
          {bootcamp.programDescription}
        </p>

        <ol className="border-t border-zinc-200 dark:border-white/10">
          {bootcamp.phases.map((phase, index) => (
            <li
              key={phase.title}
              className="grid gap-3 border-b border-zinc-200 py-8 md:grid-cols-[11rem_1fr] md:gap-8 dark:border-white/10"
            >
              <div className="text-sm text-zinc-500 dark:text-zinc-400">
                <span className="font-mono tabular-nums">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="mx-2" aria-hidden>
                  ·
                </span>
                {phase.weeksLabel}
              </div>
              <div>
                <h3 className="!mb-2 !text-xl text-zinc-950 dark:text-white">
                  {phase.title}
                </h3>
                <p className="mb-4 text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {phase.description}
                </p>
                <ul className="grid gap-x-8 gap-y-1.5 text-[15px] text-zinc-700 sm:grid-cols-2 dark:text-zinc-300">
                  {phase.topics.map((topic) => (
                    <li key={topic} className="flex gap-2.5">
                      <span
                        aria-hidden
                        className="mt-[0.6em] size-1 shrink-0 rounded-full bg-zinc-400"
                      />
                      {topic}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Enroll */}
      <section
        id="enroll"
        aria-labelledby="enroll-title"
        className="scroll-mt-24 pt-24"
      >
        <div className="rounded-2xl border border-zinc-200 bg-white p-6 sm:p-10 dark:border-white/10 dark:bg-zinc-900/40">
          <h2
            id="enroll-title"
            className="!mb-2 !text-3xl tracking-[-0.02em] text-zinc-950 dark:text-white"
          >
            {bootcamp.enrollTitle}
          </h2>
          <p className="mb-8 max-w-xl text-base text-zinc-600 dark:text-zinc-400">
            {bootcamp.enrollBody}
          </p>
          <BootcampEnrollForm
            copy={bootcamp.form}
            source={`bootcamp/${bootcamp.year}`}
          />
        </div>
      </section>
    </div>
  );
}
