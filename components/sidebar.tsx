"use client";

import * as React from "react";
import {
  IcoPlus,
  IcoSearch,
  IcoChat,
  IcoFolder,
  IcoCode,
  IcoBook,
  IcoSidebar,
  IcoChevronRight,
  Logo,
} from "./icons";
import { RECENT_CHATS, type RecentChat } from "@/lib/fixtures";

export type SidebarMode = "full" | "icon" | "hidden";
export type SidebarAction = "new" | "search" | "chats" | "projects" | "code" | "library";

type IconType = React.FC<{ size?: number; stroke?: number; className?: string }>;

const NAV_ITEMS: { id: string; label: string; icon: IconType; action: SidebarAction }[] = [
  { id: "new", label: "New chat", icon: IcoPlus, action: "new" },
  { id: "search", label: "Search", icon: IcoSearch, action: "search" },
  { id: "chats", label: "Chats", icon: IcoChat, action: "chats" },
  { id: "projects", label: "Projects", icon: IcoFolder, action: "projects" },
  { id: "code", label: "Code", icon: IcoCode, action: "code" },
  { id: "library", label: "Library", icon: IcoBook, action: "library" },
];

type FullProps = {
  onNav: (a: SidebarAction) => void;
  view: string;
  onCollapse: () => void;
  currentChatId: string;
  onPickChat: (id: string) => void;
};

function SidebarFull({ onNav, view, onCollapse, currentChatId, onPickChat }: FullProps) {
  const grouped = RECENT_CHATS.reduce<Record<string, RecentChat[]>>((acc, c) => {
    (acc[c.group] = acc[c.group] || []).push(c);
    return acc;
  }, {});
  return (
    <aside className="h-full w-[260px] shrink-0 flex flex-col border-r border-line bg-app-2">
      <div className="flex items-center justify-between px-4 pt-4 pb-2">
        <div className="flex items-center gap-2">
          <Logo size={20} className="accent" />
          <span className="font-display text-[19px] tracking-tight text-1">fauxde</span>
        </div>
        <button
          onClick={onCollapse}
          title="Collapse sidebar"
          className="text-3 hover:text-1 transition rounded-md p-1.5 hover:bg-app-3"
        >
          <IcoSidebar size={17} />
        </button>
      </div>

      <nav className="px-2 mt-2 flex flex-col gap-0.5">
        {NAV_ITEMS.map((it) => {
          const Icon = it.icon;
          const active = view === it.action;
          return (
            <button
              key={it.id}
              onClick={() => onNav(it.action)}
              className={`group flex items-center gap-3 px-2.5 h-8 rounded-md text-[13.5px] transition ${
                active ? "bg-app-3 text-1" : "text-2 hover:text-1 hover:bg-app-3"
              }`}
            >
              <Icon size={17} stroke={1.7} />
              <span>{it.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="mt-5 flex-1 overflow-y-auto nice-scroll px-2 pb-3">
        <div className="px-2.5 pb-1.5 text-[11px] uppercase tracking-[0.08em] text-3">
          Recents
        </div>
        {Object.entries(grouped).map(([group, items]) => (
          <div key={group} className="mb-2">
            <div className="px-2.5 pt-2 pb-1 text-[10.5px] tracking-wider text-3">{group}</div>
            <div className="flex flex-col gap-0.5">
              {items.map((c) => (
                <button
                  key={c.id}
                  onClick={() => onPickChat(c.id)}
                  className={`text-left truncate px-2.5 h-7 rounded-md text-[13px] transition ${
                    currentChatId === c.id
                      ? "bg-app-3 text-1"
                      : "text-2 hover:text-1 hover:bg-app-3"
                  }`}
                >
                  {c.title}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="border-t border-line p-3">
        <button className="w-full flex items-center gap-2.5 px-2 h-10 rounded-md hover:bg-app-3 transition">
          <div
            className="w-7 h-7 rounded-full grid place-items-center font-medium text-[12px]"
            style={{ background: "var(--accent)", color: "#1c1b19" }}
          >
            S
          </div>
          <div className="flex-1 text-left min-w-0">
            <div className="text-[13px] text-1 truncate">Sam Reyes</div>
            <div className="text-[11px] text-3">Pro plan</div>
          </div>
          <IcoChevronRight size={14} className="text-3" />
        </button>
      </div>
    </aside>
  );
}

type IconOnlyProps = {
  onNav: (a: SidebarAction) => void;
  view: string;
  onExpand: () => void;
};

function SidebarIconOnly({ onNav, view, onExpand }: IconOnlyProps) {
  return (
    <aside className="h-full w-[58px] shrink-0 flex flex-col items-center border-r border-line bg-app-2 py-3">
      <button
        onClick={onExpand}
        className="w-9 h-9 grid place-items-center rounded-md hover:bg-app-3 transition text-1"
        title="Expand"
      >
        <Logo size={20} className="accent" />
      </button>
      <div className="mt-3 flex flex-col gap-1">
        {NAV_ITEMS.map((it) => {
          const Icon = it.icon;
          const active = view === it.action;
          return (
            <button
              key={it.id}
              onClick={() => onNav(it.action)}
              title={it.label}
              className={`w-9 h-9 grid place-items-center rounded-md transition ${
                active ? "bg-app-3 text-1" : "text-2 hover:text-1 hover:bg-app-3"
              }`}
            >
              <Icon size={17} stroke={1.7} />
            </button>
          );
        })}
      </div>
      <div className="mt-auto">
        <div
          className="w-7 h-7 rounded-full grid place-items-center font-medium text-[12px]"
          style={{ background: "var(--accent)", color: "#1c1b19" }}
        >
          S
        </div>
      </div>
    </aside>
  );
}

function SidebarHidden({ onExpand }: { onExpand: () => void }) {
  return (
    <div className="absolute top-3 left-3 z-30 flex items-center gap-1">
      <button
        onClick={onExpand}
        className="w-9 h-9 grid place-items-center rounded-md hover:bg-app-3 transition text-2"
        title="Expand sidebar"
      >
        <IcoSidebar size={17} />
      </button>
    </div>
  );
}

export type SidebarProps = {
  mode: SidebarMode;
  view: string;
  currentChatId: string;
  onNav: (a: SidebarAction) => void;
  onPickChat: (id: string) => void;
  onCollapse: () => void;
  onExpand: () => void;
};

export function Sidebar({ mode, ...rest }: SidebarProps) {
  if (mode === "full") return <SidebarFull {...rest} />;
  if (mode === "icon") return <SidebarIconOnly {...rest} />;
  return <SidebarHidden onExpand={rest.onExpand} />;
}
