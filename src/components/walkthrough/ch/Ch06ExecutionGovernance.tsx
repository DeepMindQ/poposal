"use client";

import { motion } from "framer-motion";
import { Flag, CalendarClock, Users2, ShieldAlert, Repeat2, MapPin } from "lucide-react";
import { Reveal, Item, ChapterHeader, Section, SourceChip, IntegrityChip } from "../primitives";
import { PHASES, RESPONSIBILITIES, RISKS, RISK_ESCALATION, OPERATING_RHYTHM } from "@/data/commercial";
import Ch06OwnershipJourney from "./Ch06OwnershipJourney";

export default function Ch06() {
  return (
    <Reveal className="space-y-2">
      <ChapterHeader
        num="06"
        kicker="Chapter 06 · Execution capability"
        title="A dated 180-day execution calendar with named owners and honest risk management"
        lead="Mobilisation begins the day the mandate is signed. Every phase below is date-bound, with responsibilities assigned and dependencies logged weekly by the offshore CGO."
      />

      <Section title="Mobilisation and 180-day execution" caption="Date-bound phases — continuous preparation; sales, SDR, offshore and management activities in parallel">
        <Item className="overflow-hidden rounded-xl border border-zinc-200 bg-white">
          <div className="achala-scroll overflow-x-auto">
            <div className="flex min-w-[820px]">
              {PHASES.map((p, i) => (
                <div key={p.phase} className="relative flex-1 border-r border-zinc-100 last:border-r-0">
                  <div className={`h-1.5 w-full ${i === 0 ? "bg-achala" : i === PHASES.length - 1 ? "bg-zinc-800" : "bg-zinc-300"}`} />
                  <div className="p-4">
                    <p className="font-mono text-[10px] font-semibold text-achala">{p.window}</p>
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs font-semibold text-zinc-950">
                      <Flag className="h-3.5 w-3.5 text-achala" /> {p.phase}
                    </p>
                    <ul className="mt-3 space-y-2">
                      {p.items.map((it) => (
                        <li key={it} className="flex gap-2 text-[11px] leading-relaxed text-zinc-600">
                          <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-zinc-300" />
                          {it}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Item>
        <Item className="mt-3 flex flex-wrap items-center gap-2">
          <SourceChip source={{ doc: "A", location: "§8 Tables 27–36" }} />
          <IntegrityChip label="Execution dates are commitments; milestones are evidence-based" tone="neutral" />
        </Item>
      </Section>

      <Section title="UAE field operating rhythm" caption="How the consultant works day to day">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {[
            { icon: CalendarClock, k: "Rolling customer diary", v: OPERATING_RHYTHM.diary },
            { icon: MapPin, k: "Travel discipline", v: OPERATING_RHYTHM.travel },
            { icon: Repeat2, k: "Weekly cadence", v: OPERATING_RHYTHM.cadence },
          ].map((r) => (
            <Item key={r.k} whileHover={{ y: -3 }} className="rounded-xl border border-zinc-200 bg-white p-5 transition-shadow hover:shadow-lg">
              <r.icon className="h-5 w-5 text-achala" />
              <p className="mt-3 text-sm font-semibold text-zinc-950">{r.k}</p>
              <p className="mt-1.5 text-xs leading-relaxed text-zinc-600">{r.v}</p>
            </Item>
          ))}
        </div>
      </Section>

      <Section title="Organisational responsibilities" caption="Clear ownership protects the sales objective and both parties' commercial interests">
        <Item className="overflow-hidden rounded-xl border border-zinc-200 bg-white">
          <div className="achala-scroll overflow-x-auto">
            <table className="w-full min-w-[680px] text-sm">
              <thead>
                <tr className="border-b border-zinc-200 bg-zinc-50 text-left">
                  <th className="px-5 py-3 text-[11px] font-semibold uppercase tracking-wider text-zinc-500">Owner</th>
                  <th className="px-5 py-3 text-[11px] font-semibold uppercase tracking-wider text-zinc-500">Responsibility and evidence</th>
                </tr>
              </thead>
              <tbody>
                {RESPONSIBILITIES.map((r) => (
                  <tr key={r.owner} className="border-b border-zinc-100 last:border-b-0 hover:bg-zinc-50/60">
                    <td className="w-64 px-5 py-3.5 align-top">
                      <span className="flex items-center gap-2 font-medium text-zinc-950">
                        <Users2 className="h-3.5 w-3.5 text-achala" /> {r.owner}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-xs leading-relaxed text-zinc-600">{r.responsibility}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Item>
        <Item className="mt-3"><SourceChip source={{ doc: "A", location: "§11.1 Table 50" }} /></Item>
      </Section>

      <Section title="Dependency and risk register" caption="Each risk carries a trigger and a mitigation path">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {RISKS.map((r, i) => (
            <Item key={r.risk} whileHover={{ y: -2 }} className="rounded-xl border border-zinc-200 bg-white p-4">
              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-zinc-100 font-mono text-[10px] font-semibold text-zinc-600">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <p className="flex items-center gap-1.5 text-sm font-semibold text-zinc-950">
                    <ShieldAlert className="h-3.5 w-3.5 text-achala" /> {r.risk}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-zinc-600">{r.mitigation}</p>
                </div>
              </div>
            </Item>
          ))}
        </div>
        <Item className="mt-4 rounded-xl border border-zinc-950 bg-zinc-950 p-5">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-zinc-400">Escalation mechanics</p>
          <p className="mt-2 text-sm leading-relaxed text-zinc-200">{RISK_ESCALATION}</p>
          <p className="mt-3 font-mono text-[11px] text-zinc-500">Doc A · §11.2–11.3</p>
        </Item>
        <Item className="mt-3">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}>
            <SourceChip source={{ doc: "A", location: "§11.2 Table 51" }} />
          </motion.div>
        </Item>
      </Section>

      <Ch06OwnershipJourney />
    </Reveal>
  );
}
