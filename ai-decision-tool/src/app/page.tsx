"use client";

import { useMemo, useState } from "react";
import { COMPANY_OPTIONS, getAnalysisForCompany } from "@/data/companies";

const swotSections = [
  { key: "strengths", title: "Strengths" },
  { key: "weaknesses", title: "Weaknesses" },
  { key: "opportunities", title: "Opportunities" },
  { key: "threats", title: "Threats" },
] as const;

const pestleSections = [
  { key: "political", title: "Political" },
  { key: "economic", title: "Economic" },
  { key: "social", title: "Social" },
  { key: "technological", title: "Technological" },
  { key: "legal", title: "Legal" },
  { key: "environmental", title: "Environmental" },
] as const;

export default function Home() {
  const [companyInput, setCompanyInput] = useState(COMPANY_OPTIONS[0].value);
  const [activeCompany, setActiveCompany] = useState(
    COMPANY_OPTIONS[0].value,
  );

  const analysis = useMemo(
    () => getAnalysisForCompany(activeCompany),
    [activeCompany],
  );

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!companyInput.trim()) {
      return;
    }

    setActiveCompany(companyInput.trim());
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 text-slate-100">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-4 pb-20 pt-16 sm:px-8 lg:px-12">
        <header className="rounded-3xl border border-white/10 bg-white/5 p-8 shadow-2xl shadow-cyan-500/10 backdrop-blur">
          <span className="mb-3 inline-flex w-fit items-center gap-2 rounded-full border border-cyan-400/40 bg-cyan-400/10 px-3 py-1 text-sm font-medium text-cyan-200">
            AI Business Decision Support
          </span>
          <h1 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Generate instant strategic intelligence for any company.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-200/80">
            Select a company from the shortlist or type your own to produce an
            actionable snapshot including SWOT, PESTLE, competitor insights,
            pricing approach, marketing direction, and a concise growth plan.
          </p>
          <form
            onSubmit={handleSubmit}
            className="mt-8 flex flex-col gap-4 sm:flex-row"
          >
            <div className="flex-1">
              <label
                htmlFor="company-input"
                className="sr-only"
              >
                Company name
              </label>
              <input
                id="company-input"
                list="company-options"
                value={companyInput}
                onChange={(event) => setCompanyInput(event.target.value)}
                placeholder="Start typing a company name..."
                className="w-full rounded-2xl border border-white/15 bg-slate-950/60 px-5 py-3 text-base text-white shadow-inner shadow-black/20 outline-none transition focus:border-cyan-300 focus:ring focus:ring-cyan-400/40"
              />
              <datalist id="company-options">
                {COMPANY_OPTIONS.map((option) => (
                  <option
                    key={option.value}
                    value={option.value}
                  >
                    {option.description}
                  </option>
                ))}
              </datalist>
            </div>
            <button
              type="submit"
              className="inline-flex items-center justify-center rounded-2xl bg-cyan-400 px-6 py-3 text-base font-semibold text-slate-950 transition hover:bg-cyan-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-200"
            >
              Generate Analysis
            </button>
          </form>
          <p className="mt-3 text-sm text-slate-300/70">
            Tip: choose from suggested companies or enter any name to craft a
            custom brief instantly.
          </p>
        </header>

        <main className="flex flex-col gap-8">
          <section className="grid gap-6 rounded-3xl border border-white/10 bg-white/5 p-8 shadow-lg shadow-indigo-500/10 backdrop-blur md:grid-cols-[1fr_2fr]">
            <div>
              <h2 className="text-sm font-medium uppercase tracking-wide text-cyan-200">
                Company Snapshot
              </h2>
              <p className="mt-2 text-3xl font-semibold text-white">
                {analysis.name}
              </p>
            </div>
            <p className="text-base leading-relaxed text-slate-200/90">
              {analysis.overview}
            </p>
          </section>

          <section className="grid gap-6 lg:grid-cols-2">
            {swotSections.map((section) => (
              <article
                key={section.key}
                className="flex flex-col gap-3 rounded-3xl border border-white/10 bg-white/5 p-6 shadow-lg shadow-black/30 backdrop-blur"
              >
                <h3 className="text-lg font-semibold text-white">
                  {section.title}
                </h3>
                <ul className="space-y-2 text-sm leading-relaxed text-slate-200/90">
                  {analysis.swot[section.key].map((item, index) => (
                    <li
                      key={index}
                      className="flex gap-2"
                    >
                      <span className="mt-1 inline-block h-2 w-2 flex-none rounded-full bg-cyan-300" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </section>

          <section className="rounded-3xl border border-white/10 bg-white/5 p-8 shadow-lg shadow-black/30 backdrop-blur">
            <h2 className="text-lg font-semibold text-white">
              PESTLE Analysis
            </h2>
            <div className="mt-6 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {pestleSections.map((section) => (
                <article
                  key={section.key}
                  className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-slate-950/40 p-5"
                >
                  <h3 className="text-sm font-semibold uppercase tracking-wide text-cyan-200">
                    {section.title}
                  </h3>
                  <ul className="space-y-2 text-sm leading-relaxed text-slate-200/90">
                    {analysis.pestle[section.key].map((item, index) => (
                      <li
                        key={index}
                        className="flex gap-2"
                      >
                        <span className="mt-1 inline-block h-1.5 w-1.5 flex-none rounded-full bg-cyan-300" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </section>

          <section className="grid gap-6 lg:grid-cols-[2fr_1fr]">
            <article className="rounded-3xl border border-white/10 bg-white/5 p-7 shadow-lg shadow-black/30 backdrop-blur">
              <h2 className="text-lg font-semibold text-white">
                Competitor Landscape
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-200/80">
                Benchmark against leading market players to frame positioning.
              </p>
              <ul className="mt-4 flex flex-wrap gap-3">
                {analysis.competitors.map((competitor, index) => (
                  <li
                    key={`${competitor}-${index}`}
                    className="rounded-full border border-cyan-300/50 bg-cyan-400/10 px-4 py-2 text-sm font-medium text-cyan-100"
                  >
                    {competitor}
                  </li>
                ))}
              </ul>
            </article>
            <article className="flex flex-col gap-4 rounded-3xl border border-white/10 bg-white/5 p-7 shadow-lg shadow-black/30 backdrop-blur">
              <div>
                <h2 className="text-lg font-semibold text-white">
                  Pricing Strategy
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-200/90">
                  {analysis.pricingStrategy}
                </p>
              </div>
              <div className="border-t border-white/10 pt-4">
                <h2 className="text-lg font-semibold text-white">
                  Marketing Strategy
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-200/90">
                  {analysis.marketingStrategy}
                </p>
              </div>
            </article>
          </section>

          <section className="rounded-3xl border border-white/10 bg-gradient-to-br from-cyan-500/20 via-slate-900/60 to-indigo-500/20 p-8 shadow-xl shadow-indigo-900/20 backdrop-blur">
            <h2 className="text-lg font-semibold text-white">
              Growth Plan Summary
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-100/90">
              {analysis.growthPlan}
            </p>
          </section>
        </main>

        <footer className="pb-6 text-xs text-slate-500">
          Generated insights are synthesized from curated strategy heuristics
          and should be validated against the latest market intelligence.
        </footer>
      </div>
    </div>
  );
}
