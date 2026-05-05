"use client";

import * as React from "react";
import {
  IcoPlus,
  IcoCpu,
  IcoChevronDown,
  IcoArrowUp,
  IcoSparkle,
  IcoCode,
  IcoEdit,
  IcoTable,
} from "./icons";

type IconType = React.FC<{ size?: number; stroke?: number; className?: string }>;

const SUGGESTIONS: { id: string; label: string; icon: IconType }[] = [
  { id: "plan", label: "Plan", icon: IcoSparkle },
  { id: "code", label: "Code", icon: IcoCode },
  { id: "write", label: "Write", icon: IcoEdit },
  { id: "analyze", label: "Analyze", icon: IcoTable },
];

export type ComposerProps = {
  onSubmit: (text: string) => void;
  onAttach?: () => void;
  compact?: boolean;
};

export function Composer({ onSubmit, onAttach, compact = false }: ComposerProps) {
  const [val, setVal] = React.useState("");
  const [modelOpen, setModelOpen] = React.useState(false);
  const [model, setModel] = React.useState("Coral 4.5");
  const taRef = React.useRef<HTMLTextAreaElement | null>(null);

  React.useEffect(() => {
    const ta = taRef.current;
    if (!ta) return;
    ta.style.height = "auto";
    ta.style.height = Math.min(ta.scrollHeight, 220) + "px";
  }, [val]);

  const send = () => {
    if (!val.trim()) return;
    onSubmit(val.trim());
    setVal("");
  };

  return (
    <div className="w-full">
      <div className="surface border rounded-2xl px-4 pt-3 pb-2.5 shadow-[0_1px_0_rgba(255,255,255,0.02)]">
        <textarea
          ref={taRef}
          value={val}
          onChange={(e) => setVal(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              send();
            }
          }}
          rows={compact ? 1 : 2}
          placeholder="How can I help today?"
          className="w-full bg-transparent outline-none resize-none text-[15px] text-1 placeholder:text-3 leading-snug"
        />
        <div className="flex items-center justify-between pt-2">
          <div className="flex items-center gap-1.5">
            <button
              onClick={onAttach}
              className="w-8 h-8 grid place-items-center rounded-md text-2 hover:text-1 hover:bg-app-3 transition"
              title="Attach"
            >
              <IcoPlus size={17} />
            </button>
            <button
              className="w-8 h-8 grid place-items-center rounded-md text-2 hover:text-1 hover:bg-app-3 transition"
              title="Tools"
            >
              <IcoCpu size={16} />
            </button>
          </div>
          <div className="flex items-center gap-2">
            <div className="relative">
              <button
                onClick={() => setModelOpen((o) => !o)}
                className="flex items-center gap-1.5 px-2.5 h-8 rounded-md text-[12.5px] text-2 hover:text-1 hover:bg-app-3 transition"
              >
                <span>{model}</span>
                <span className="text-3">·</span>
                <span className="text-3">Adaptive</span>
                <IcoChevronDown size={13} />
              </button>
              {modelOpen && (
                <div className="absolute right-0 bottom-10 surface border rounded-xl p-1.5 w-56 shadow-2xl z-20">
                  {["Coral 4.5", "Coral 4.5 Sonnet", "Coral 3 Haiku", "Coral 4.7 Opus"].map((m) => (
                    <button
                      key={m}
                      onClick={() => {
                        setModel(m);
                        setModelOpen(false);
                      }}
                      className={`w-full text-left px-2.5 py-2 rounded-md text-[13px] transition ${
                        model === m ? "bg-app-3 text-1" : "text-2 hover:text-1 hover:bg-app-3"
                      }`}
                    >
                      {m}
                    </button>
                  ))}
                </div>
              )}
            </div>
            <button
              onClick={send}
              disabled={!val.trim()}
              className="w-8 h-8 grid place-items-center rounded-md transition disabled:opacity-40 disabled:cursor-not-allowed"
              style={{
                background: val.trim() ? "var(--accent)" : "transparent",
                color: val.trim() ? "#1c1b19" : "var(--text-2)",
              }}
              title="Send"
            >
              <IcoArrowUp size={16} stroke={2.2} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function SuggestionChips({ onPick }: { onPick: (label: string) => void }) {
  return (
    <div className="flex items-center justify-center gap-2 flex-wrap mt-4">
      {SUGGESTIONS.map((s) => {
        const Icon = s.icon;
        return (
          <button
            key={s.id}
            onClick={() => onPick(s.label)}
            className="flex items-center gap-2 px-3.5 h-9 rounded-full surface border text-[13px] text-2 hover:text-1 hover:surface-2 transition"
          >
            <Icon size={14} className="accent" />
            <span>{s.label}</span>
          </button>
        );
      })}
    </div>
  );
}
