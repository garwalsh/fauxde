"use client";

import * as React from "react";
import {
  IcoPlus,
  IcoFolder,
  IcoChat,
  IcoFile,
  IcoChevronLeft,
  IcoEdit,
} from "./icons";
import { Composer } from "./composer";
import { PROJECTS, type Project } from "@/lib/fixtures";

export function ProjectsList({ onOpen }: { onOpen: (id: string) => void }) {
  return (
    <div className="flex-1 overflow-y-auto nice-scroll">
      <div className="max-w-[920px] mx-auto px-8 pt-14 pb-20">
        <div className="flex items-end justify-between mb-8">
          <div>
            <div className="text-[12px] uppercase tracking-[0.1em] text-3 mb-1.5">
              Workspace
            </div>
            <h1 className="font-display text-[36px] tracking-tight text-1">Projects</h1>
            <p className="text-[14px] text-2 mt-2 max-w-md">
              Long-running threads grouped by goal. Each project keeps its own files,
              instructions, and chat history.
            </p>
          </div>
          <button
            className="flex items-center gap-2 px-3.5 h-9 rounded-md text-[13px] transition"
            style={{ background: "var(--accent)", color: "#1c1b19" }}
          >
            <IcoPlus size={14} stroke={2.2} />
            <span>New project</span>
          </button>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {PROJECTS.map((p) => (
            <button
              key={p.id}
              onClick={() => onOpen(p.id)}
              className="text-left surface border rounded-xl p-5 hover:surface-2 transition group"
            >
              <div className="flex items-start gap-3">
                <div
                  className="w-9 h-9 rounded-md grid place-items-center shrink-0"
                  style={{ background: p.color + "22", color: p.color }}
                >
                  <IcoFolder size={17} stroke={1.8} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-[15px] text-1 font-medium mb-1 truncate">{p.name}</div>
                  <div className="text-[12.5px] text-2 leading-relaxed line-clamp-2 mb-3">
                    {p.desc}
                  </div>
                  <div className="flex items-center gap-3 text-[11.5px] text-3">
                    <span className="flex items-center gap-1">
                      <IcoChat size={11} /> {p.chats} chats
                    </span>
                    <span className="flex items-center gap-1">
                      <IcoFile size={11} /> {p.files} files
                    </span>
                    <span className="ml-auto">{p.updated}</span>
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ProjectDetail({
  project,
  onBack,
  onSubmit,
}: {
  project: Project;
  onBack: () => void;
  onSubmit: (t: string) => void;
}) {
  return (
    <div className="flex-1 flex flex-col h-full min-w-0">
      <div className="flex-1 overflow-y-auto nice-scroll">
        <div className="max-w-[860px] mx-auto px-8 pt-12 pb-12">
          <button
            onClick={onBack}
            className="flex items-center gap-1.5 text-[12.5px] text-3 hover:text-1 transition mb-8"
          >
            <IcoChevronLeft size={13} />
            <span>All projects</span>
          </button>

          <div className="flex items-start gap-4 mb-10">
            <div
              className="w-14 h-14 rounded-xl grid place-items-center shrink-0"
              style={{ background: project.color + "22", color: project.color }}
            >
              <IcoFolder size={24} stroke={1.6} />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <h1 className="font-display text-[30px] tracking-tight text-1">
                  {project.name}
                </h1>
                <button className="text-3 hover:text-1 transition p-1.5 rounded-md hover:bg-app-3">
                  <IcoEdit size={14} />
                </button>
              </div>
              <p className="text-[14px] text-2 mt-1 max-w-xl leading-relaxed">{project.desc}</p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4 mb-10">
            <div className="surface border rounded-xl p-4">
              <div className="text-[11px] uppercase tracking-wider text-3 mb-2">
                Project knowledge
              </div>
              <div className="text-[13px] text-1 mb-1">{project.files} files attached</div>
              <div className="text-[12px] text-3">
                PDFs, docs, snippets the model can reference.
              </div>
            </div>
            <div className="surface border rounded-xl p-4">
              <div className="text-[11px] uppercase tracking-wider text-3 mb-2">
                Custom instructions
              </div>
              <div className="text-[13px] text-1 mb-1">Set</div>
              <div className="text-[12px] text-3 line-clamp-2">
                Always cite specific files. Default to bullets over paragraphs.
              </div>
            </div>
            <div className="surface border rounded-xl p-4">
              <div className="text-[11px] uppercase tracking-wider text-3 mb-2">
                Last activity
              </div>
              <div className="text-[13px] text-1 mb-1">{project.updated}</div>
              <div className="text-[12px] text-3">{project.chats} threads in this project</div>
            </div>
          </div>

          <div className="mb-10">
            <Composer onSubmit={onSubmit} compact />
          </div>

          <div>
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-[14px] text-1 font-medium">Recent threads</h2>
              <button className="text-[12px] text-3 hover:text-1 transition">View all</button>
            </div>
            <div className="surface border rounded-xl divide-y divide-[color:var(--line)]">
              {[
                {
                  t: "Naming the metrics service",
                  s: "We landed on 'Pulse' after weighing five options. Notes on tradeoffs inside.",
                  time: "2h ago",
                },
                {
                  t: "Rollout brief — v0.4",
                  s: "Draft of internal announcement, plus the talking points for the all-hands.",
                  time: "yesterday",
                },
                {
                  t: "Migration risk register",
                  s: "Top three risks ranked by blast radius, with owner per row.",
                  time: "3 days ago",
                },
                {
                  t: "Interview prep — platform leads",
                  s: "Question bank organized by signal we're trying to read.",
                  time: "1 week ago",
                },
              ].map((t, i) => (
                <button
                  key={i}
                  className="w-full flex items-start gap-4 text-left p-4 hover:bg-app-3 transition first:rounded-t-xl last:rounded-b-xl"
                >
                  <div className="flex-1 min-w-0">
                    <div className="text-[13.5px] text-1 mb-0.5">{t.t}</div>
                    <div className="text-[12.5px] text-2 truncate">{t.s}</div>
                  </div>
                  <div className="text-[11.5px] text-3 shrink-0">{t.time}</div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
