"use client";

import { useEffect, useRef, useState } from "react";
import {
  AlertTriangle,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Image as ImageIcon,
} from "lucide-react";
import { guideData } from "@/data/guide";

export function StageRulesSection() {
  const stages = guideData.stages;
  const total = stages.length;
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [mpTab, setMpTab] = useState<"create" | "join">("create");
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  const activeStage = stages[selectedIndex] ?? stages[0];
  const hasStageMedia = activeStage.mediaSrc.trim().length > 0;
  const sportsStages = stages.filter((s) => s.category.startsWith("스포츠"));
  const specialStages = stages.filter((s) => !s.category.startsWith("스포츠"));

  useEffect(() => {
    if (!isDropdownOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsDropdownOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsDropdownOpen(false);
    };

    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isDropdownOpen]);

  const handlePrev = () =>
    setSelectedIndex((prev) => (prev - 1 + total) % total);
  const handleNext = () => setSelectedIndex((prev) => (prev + 1) % total);

  const selectById = (id: string) => {
    const idx = stages.findIndex((s) => s.id === id);
    if (idx !== -1) setSelectedIndex(idx);
    setIsDropdownOpen(false);
  };

  return (
    <section className="bg-[var(--bg)]">
      <div className="mx-auto max-w-6xl px-4 pt-5 pb-12 sm:px-6 lg:pt-6 lg:pb-14">
        <div className="mb-4 flex items-center gap-2.5">
          <span className="inline-block h-5 w-1 rounded-xs bg-[var(--accent)]" />
          <h2 className="text-xl font-black tracking-tight text-[var(--text)] sm:text-2xl">
            {guideData.stagesHeadline}
          </h2>
        </div>

        {/* Full-Width Stage Card: Dark Header Bar + 5:7 Media & Rules Split */}
        <div className="rounded-md border border-white/[0.08] bg-[#1A1D24]">
          {/* Dark Top Header Bar */}
          <div className="flex items-stretch gap-2 rounded-t-md border-b border-white/[0.08] bg-[#14171D] px-4 py-3 sm:items-center sm:px-5 sm:py-3.5">
            <div ref={dropdownRef} className="relative min-w-0 flex-1">
              <button
                type="button"
                aria-haspopup="listbox"
                aria-expanded={isDropdownOpen}
                onClick={() => setIsDropdownOpen((prev) => !prev)}
                className={`flex min-h-10 w-full cursor-pointer items-center justify-between gap-2 rounded-md border bg-[#0E1014] px-3 py-2 text-left transition-colors sm:px-3.5 ${
                  isDropdownOpen
                    ? "border-[var(--accent)]"
                    : "border-white/15 hover:border-white/30"
                }`}
              >
                <div className="flex min-w-0 items-baseline gap-2 sm:items-center sm:gap-2.5">
                  <span className="shrink-0 font-mono text-xs font-bold text-[#F3C94C]/85">
                    {activeStage.index}
                  </span>
                  <span className="break-keep text-[13px] font-extrabold leading-snug text-white sm:text-sm">
                    {activeStage.name}
                  </span>
                  <span className="hidden shrink-0 rounded-sm border border-white/10 bg-[#1A1D24] px-1.5 py-0.5 text-[11px] font-bold text-[var(--text-muted)] md:inline-block">
                    {activeStage.category}
                  </span>
                </div>

                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-[var(--text-muted)] transition-transform duration-200 ${
                    isDropdownOpen ? "rotate-180 text-[var(--accent)]" : ""
                  }`}
                />
              </button>

              {/* Grouped Dark Dropdown Menu */}
              {isDropdownOpen && (
                <div
                  role="listbox"
                  className="absolute inset-x-0 top-full z-30 mt-1.5 max-h-80 overflow-y-auto rounded-md border border-white/15 bg-[#111318] p-1.5 shadow-[0_18px_40px_rgba(0,0,0,0.65)]"
                >
                  <div className="px-2.5 py-1.5 text-[10px] font-extrabold tracking-wider text-[var(--text-muted)]">
                    스포츠 ({sportsStages.length})
                  </div>
                  {sportsStages.map((stage) => {
                    const isSelected = stage.id === activeStage.id;
                    return (
                      <button
                        key={stage.id}
                        type="button"
                        role="option"
                        aria-selected={isSelected}
                        onClick={() => selectById(stage.id)}
                        className={`flex w-full cursor-pointer items-start justify-between gap-2.5 rounded-sm px-2.5 py-2 text-left text-xs transition-colors sm:items-center ${
                          isSelected
                            ? "bg-[#1E222B] text-[var(--accent)]"
                            : "text-[var(--text)] hover:bg-[#1A1D24]"
                        }`}
                      >
                        <div className="flex min-w-0 items-baseline gap-2">
                          <span className="shrink-0 font-mono text-[11px] font-bold text-[var(--text-muted)]">
                            {stage.index}
                          </span>
                          <span className="break-keep font-bold leading-snug">
                            {stage.name}
                          </span>
                        </div>
                        <span className="shrink-0 text-[10px] font-medium text-[var(--text-muted)] sm:text-[11px]">
                          {stage.category.replace("스포츠 · ", "")}
                        </span>
                      </button>
                    );
                  })}

                  <div className="mt-1.5 border-t border-white/10 px-2.5 pt-2 pb-1.5 text-[10px] font-extrabold tracking-wider text-[var(--text-muted)]">
                    특수 & 허브 ({specialStages.length})
                  </div>
                  {specialStages.map((stage) => {
                    const isSelected = stage.id === activeStage.id;
                    return (
                      <button
                        key={stage.id}
                        type="button"
                        role="option"
                        aria-selected={isSelected}
                        onClick={() => selectById(stage.id)}
                        className={`flex w-full cursor-pointer items-start justify-between gap-2.5 rounded-sm px-2.5 py-2 text-left text-xs transition-colors sm:items-center ${
                          isSelected
                            ? "bg-[#1E222B] text-[var(--accent)]"
                            : "text-[var(--text)] hover:bg-[#1A1D24]"
                        }`}
                      >
                        <div className="flex min-w-0 items-baseline gap-2">
                          <span className="shrink-0 font-mono text-[11px] font-bold text-[var(--text-muted)]">
                            {stage.index}
                          </span>
                          <span className="break-keep font-bold leading-snug">
                            {stage.name}
                          </span>
                        </div>
                        <span className="shrink-0 text-[10px] font-medium text-[var(--text-muted)] sm:text-[11px]">
                          {stage.category}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Quick Prev / Next Cycle Buttons */}
            <div className="flex shrink-0 items-center gap-1">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="이전 스테이지"
                className="inline-flex h-10 w-9 cursor-pointer items-center justify-center rounded-md border border-white/10 bg-[#0E1014] text-[var(--text-muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <ChevronLeft className="h-4 w-4 stroke-[2.2]" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="다음 스테이지"
                className="inline-flex h-10 w-9 cursor-pointer items-center justify-center rounded-md border border-white/10 bg-[#0E1014] text-[var(--text-muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <ChevronRight className="h-4 w-4 stroke-[2.2]" />
              </button>
            </div>
          </div>

          {/* Stage Body: Left 6 cols (16:9 Quarter-View Preview) + Right 6 cols (Meta + Rules) */}
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left 6 cols: Fixed 16:9 Stage Quarter-View Image */}
            <div className="flex items-center p-4 pb-0 sm:px-5 lg:col-span-6 lg:border-r lg:border-white/[0.08] lg:p-5">
              <div className="relative aspect-video w-full overflow-hidden rounded-md border border-white/[0.08] bg-[#0E1014]">
                {hasStageMedia ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={activeStage.mediaSrc}
                    alt={`${activeStage.name} 스테이지 쿼터뷰`}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-[var(--surface-alt)] px-4 text-center">
                    <div className="flex h-10 w-10 items-center justify-center rounded-md border border-white/10 bg-[var(--surface)] text-[#F3C94C]">
                      <ImageIcon className="h-5 w-5 stroke-[2.2]" />
                    </div>
                    <code className="rounded-sm border border-white/10 bg-[var(--surface)] px-2.5 py-1 font-mono text-[11px] font-bold text-[var(--text-muted)]">
                      {activeStage.expectedPath}
                    </code>
                  </div>
                )}
              </div>
            </div>

            {/* Right 6 cols: Stage Meta + Tight-Label 4-Row Rule Table */}
            <div className="flex flex-col justify-center px-4 pt-3 pb-4 sm:px-5 lg:col-span-6 lg:py-4">
              {/* Selected Stage Meta Strip */}
              <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 text-xs font-bold">
                <span className="text-[var(--text-muted)]">
                  {activeStage.category} · {activeStage.players}
                </span>
                <span className="rounded-sm border border-white/10 bg-[#14171D] px-2 py-0.5 text-[11px] font-bold text-[#D4D8E1]">
                  {activeStage.modeTag}
                </span>
              </div>

              <dl className="divide-y divide-white/[0.06] border-t border-white/[0.08]">
                <div className="flex flex-col gap-0.5 py-2 sm:flex-row sm:items-baseline sm:gap-4 lg:min-h-[50px] lg:py-2.5">
                  <dt className="text-xs font-bold text-[#F3C94C] sm:w-20 sm:shrink-0">
                    목표 · 승리
                  </dt>
                  <dd className="min-w-0 flex-1 text-sm font-extrabold text-white">
                    {activeStage.winCondition}
                  </dd>
                </div>

                <div className="flex flex-col gap-0.5 py-2 sm:flex-row sm:items-baseline sm:gap-4 lg:min-h-[50px] lg:py-2.5">
                  <dt className="text-xs font-bold text-[var(--text-muted)] sm:w-20 sm:shrink-0">
                    싱글
                  </dt>
                  <dd className="min-w-0 flex-1 text-xs font-medium leading-snug text-[#B8BDC7] sm:text-sm">
                    {activeStage.singleRule}
                  </dd>
                </div>

                <div className="flex flex-col gap-0.5 py-2 sm:flex-row sm:items-baseline sm:gap-4 lg:min-h-[50px] lg:py-2.5">
                  <dt className="text-xs font-bold text-[var(--text-muted)] sm:w-20 sm:shrink-0">
                    멀티
                  </dt>
                  <dd className="min-w-0 flex-1 text-xs font-medium leading-snug text-[#B8BDC7] sm:text-sm">
                    {activeStage.multiRule}
                  </dd>
                </div>

                <div className="flex flex-col gap-0.5 py-2 last:pb-0 sm:flex-row sm:items-baseline sm:gap-4 lg:min-h-[50px] lg:py-2.5">
                  <dt className="text-xs font-bold text-[var(--text-muted)] sm:w-20 sm:shrink-0">
                    핵심 기믹
                  </dt>
                  <dd className="min-w-0 flex-1 text-xs font-medium text-[#B8BDC7] sm:text-sm">
                    {activeStage.gimmick}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>

        {/* Full-Width Compact Multiplayer Card Below */}
        <div className="mt-4 rounded-md border border-white/[0.08] bg-[#1A1D24]">
          {/* Dark Top Header Bar */}
          <div className="flex items-center justify-between gap-2 rounded-t-md border-b border-white/[0.08] bg-[#14171D] px-4 py-3 sm:px-5 sm:py-3.5">
            <h3 className="text-sm font-extrabold text-white">멀티플레이</h3>
            <div className="flex gap-1.5">
              <button
                type="button"
                onClick={() => setMpTab("create")}
                className={`inline-flex h-8 cursor-pointer items-center rounded-md border px-2.5 text-xs font-bold transition-colors ${
                  mpTab === "create"
                    ? "border-[var(--accent)] bg-transparent text-[var(--accent)]"
                    : "border-white/10 bg-[#0E1014] text-[var(--text-muted)] hover:border-white/25 hover:text-[var(--text)]"
                }`}
              >
                방 만들기
              </button>
              <button
                type="button"
                onClick={() => setMpTab("join")}
                className={`inline-flex h-8 cursor-pointer items-center rounded-md border px-2.5 text-xs font-bold transition-colors ${
                  mpTab === "join"
                    ? "border-[var(--accent)] bg-transparent text-[var(--accent)]"
                    : "border-white/10 bg-[#0E1014] text-[var(--text-muted)] hover:border-white/25 hover:text-[var(--text)]"
                }`}
              >
                방 참여
              </button>
            </div>
          </div>

          {/* Horizontal Split on Desktop (5:7), Stacked on Mobile */}
          <div className="grid grid-cols-1 gap-4 px-4 py-3.5 sm:px-5 lg:grid-cols-12 lg:items-stretch lg:gap-5 lg:py-4">
            <ol className="divide-y divide-white/[0.06] lg:col-span-5">
              {(mpTab === "create"
                ? guideData.multiplayer.createSteps
                : guideData.multiplayer.joinSteps
              ).map((step, idx) => (
                <li
                  key={step}
                  className="flex items-start gap-2.5 py-2.5 first:pt-0.5 last:pb-0.5 text-xs font-medium leading-snug text-[#B8BDC7] sm:text-sm"
                >
                  <span className="mt-0.5 font-mono text-xs font-bold text-[#F3C94C]/80">
                    0{idx + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>

            {/* Restrained Warning Strip */}
            <div className="flex flex-col justify-center rounded-sm border-l-2 border-l-[var(--accent)] bg-[#14171D] px-4 py-3 lg:col-span-7">
              <div className="flex items-center gap-1.5 text-xs font-bold text-[#F3C94C]">
                <AlertTriangle className="h-3.5 w-3.5 stroke-[2.2]" />
                <span>주의사항</span>
              </div>
              <ul className="mt-1.5 space-y-1">
                {guideData.multiplayer.warnings.map((warning) => (
                  <li
                    key={warning}
                    className="text-xs font-medium leading-snug text-[var(--text-muted)]"
                  >
                    · {warning}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
