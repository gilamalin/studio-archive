"use client";

import { useState } from "react";
import { ChevronRight } from "lucide-react";
import { teamData } from "@/data/team";
import type { TeamMember } from "@/data/types";
import { MemberDetailModal } from "./MemberDetailModal";

export function TeamSection() {
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);

  return (
    <section className="bg-[var(--bg)]">
      <div className="mx-auto max-w-6xl px-4 pt-8 pb-6 sm:px-6 lg:pt-10 lg:pb-8">
        <div className="mb-5 flex items-center gap-2.5">
          <span className="inline-block h-5 w-1 rounded-xs bg-[var(--accent)]" />
          <h1 className="text-xl font-black tracking-tight text-[var(--text)] sm:text-2xl">
            {teamData.headline}
          </h1>
        </div>

        {/* Individual Flat Surface Member Boxes */}
        <div className="space-y-3">
          {teamData.members.map((member) => {
            const hasAvatar = member.avatarSrc.trim().length > 0;

            return (
              <button
                key={member.id}
                type="button"
                onClick={() => setSelectedMember(member)}
                aria-label={`${member.name} 작업 내역 보기`}
                className="group flex w-full cursor-pointer items-center justify-between gap-4 rounded-md border border-white/[0.08] bg-[#1A1D24] p-4 text-left transition-colors hover:border-white/25 hover:bg-[#1E222B] sm:p-5"
              >
                <div className="flex min-w-0 items-center gap-4">
                  {/* Profile Avatar Slot */}
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-sm border border-white/10 bg-[var(--surface)]">
                    {hasAvatar ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={member.avatarSrc}
                        alt={member.name}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <span className="font-mono text-sm font-bold text-[var(--text-muted)]">
                        {member.index}
                      </span>
                    )}
                  </div>

                  {/* Bio */}
                  <div className="min-w-0">
                    <h2 className="text-base font-extrabold text-[var(--text)]">
                      {member.name}
                    </h2>

                    <p className="mt-1 text-xs font-medium text-[var(--text-muted)] sm:text-sm">
                      {member.oneLiner}
                    </p>
                  </div>
                </div>

                {/* Subtle Interactive Affordance Chevron */}
                <ChevronRight className="h-4 w-4 shrink-0 text-[var(--text-muted)] transition-all group-hover:translate-x-0.5 group-hover:text-[var(--accent)]" />
              </button>
            );
          })}
        </div>
      </div>

      <MemberDetailModal
        member={selectedMember}
        onClose={() => setSelectedMember(null)}
      />
    </section>
  );
}
