"use client";

import * as React from "react";
import { IcoQuote, IcoBranch, IcoX } from "./icons";
import type { Sidequest, PendingQuote } from "@/lib/fixtures";

function SidequestComposer({
  quote,
  onSubmit,
  onCancel,
}: {
  quote: string;
  onSubmit: (q: string) => void;
  onCancel: () => void;
}) {
  const [val, setVal] = React.useState("");
  return (
    <div className="surface-2 border border-line-2 rounded-xl p-3">
      <div className="flex items-start gap-2 mb-2.5 pb-2.5 border-b border-line">
        <IcoQuote size={13} className="accent mt-1 shrink-0" />
        <div className="text-[12.5px] text-2 italic leading-snug line-clamp-3">{quote}</div>
        <button
          onClick={onCancel}
          className="text-3 hover:text-1 transition shrink-0"
        >
          <IcoX size={13} />
        </button>
      </div>
      <textarea
        autoFocus
        value={val}
        onChange={(e) => setVal(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            if (val.trim()) {
              onSubmit(val.trim());
              setVal("");
            }
          }
        }}
        rows={3}
        placeholder="What do you want to know about this?"
        className="w-full bg-transparent outline-none resize-none text-[13.5px] text-1 placeholder:text-3 leading-relaxed"
      />
      <div className="flex justify-end mt-1">
        <button
          onClick={() => {
            if (val.trim()) {
              onSubmit(val.trim());
              setVal("");
            }
          }}
          disabled={!val.trim()}
          className="px-3 h-7 rounded-md text-[12px] transition disabled:opacity-40"
          style={{ background: "var(--accent)", color: "#1c1b19" }}
        >
          Ask
        </button>
      </div>
    </div>
  );
}

function SidequestItem({
  sq,
  idx,
  isActive,
  onClick,
  onDelete,
}: {
  sq: Sidequest;
  idx: number;
  isActive: boolean;
  onClick: () => void;
  onDelete: () => void;
}) {
  return (
    <div
      onClick={onClick}
      className={`group relative rounded-xl p-3 cursor-pointer transition border ${
        isActive ? "surface-2 border-line-2" : "border-transparent hover:bg-app-3"
      }`}
    >
      <div className="flex items-start gap-2 mb-1.5">
        <span
          className="shrink-0 mt-0.5 inline-flex items-center justify-center text-[10px] font-medium rounded-full"
          style={{
            background: "var(--accent)",
            color: "#1c1b19",
            minWidth: 16,
            height: 16,
            padding: "0 4px",
          }}
        >
          {idx + 1}
        </span>
        <div className="text-[12px] text-3 italic leading-snug line-clamp-2 flex-1">
          &ldquo;{sq.quote}&rdquo;
        </div>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onDelete();
          }}
          className="opacity-0 group-hover:opacity-100 text-3 hover:text-1 transition"
          title="Delete"
        >
          <IcoX size={12} />
        </button>
      </div>
      <div className="text-[13.5px] text-1 mb-1.5 leading-snug font-medium">{sq.question}</div>
      {sq.streaming ? (
        <div className="text-[12.5px] text-2 leading-relaxed">
          {sq.answer}
          <span className="caret accent" />
        </div>
      ) : sq.answer ? (
        <div className="text-[12.5px] text-2 leading-relaxed">{sq.answer}</div>
      ) : (
        <div className="text-[12px] text-3 italic">Thinking…</div>
      )}
    </div>
  );
}

export type SidequestsPanelProps = {
  sidequests: Sidequest[];
  pendingQuote: PendingQuote | null;
  onSubmitNew: (q: string) => void;
  onCancelNew: () => void;
  activeId: string | null;
  onSelect: (id: string) => void;
  onDelete: (id: string) => void;
  onClose: () => void;
};

export function SidequestsPanel({
  sidequests,
  pendingQuote,
  onSubmitNew,
  onCancelNew,
  activeId,
  onSelect,
  onDelete,
  onClose,
}: SidequestsPanelProps) {
  return (
    <div className="h-full w-[380px] shrink-0 border-l border-line bg-app-2 flex flex-col">
      <div className="flex items-center justify-between px-4 h-12 border-b border-line">
        <div className="flex items-center gap-2">
          <IcoBranch size={15} className="accent" />
          <span className="text-[13px] font-medium text-1">Sidequests</span>
          <span className="text-[11px] text-3">· {sidequests.length}</span>
        </div>
        <button
          onClick={onClose}
          className="text-3 hover:text-1 transition rounded-md p-1.5 hover:bg-app-3"
        >
          <IcoX size={15} />
        </button>
      </div>

      <div className="px-3 py-2 text-[11px] text-3 leading-relaxed border-b border-line">
        Branch questions off any passage in the main answer. Answers stay here so they
        don&rsquo;t crowd the thread.
      </div>

      <div className="flex-1 overflow-y-auto nice-scroll p-3 space-y-2">
        {pendingQuote && (
          <SidequestComposer
            quote={pendingQuote.text}
            onSubmit={onSubmitNew}
            onCancel={onCancelNew}
          />
        )}
        {sidequests.length === 0 && !pendingQuote && (
          <div className="text-center pt-12 px-4">
            <div
              className="w-10 h-10 mx-auto rounded-full grid place-items-center mb-3"
              style={{ background: "var(--bg-3)" }}
            >
              <IcoQuote size={16} className="accent" />
            </div>
            <div className="text-[13px] text-1 mb-1">No sidequests yet</div>
            <div className="text-[12px] text-3 leading-relaxed">
              Highlight any text in an answer and click <em>Ask about this</em> to start one.
            </div>
          </div>
        )}
        {sidequests.map((sq, i) => (
          <SidequestItem
            key={sq.id}
            sq={sq}
            idx={i}
            isActive={activeId === sq.id}
            onClick={() => onSelect(sq.id)}
            onDelete={() => onDelete(sq.id)}
          />
        ))}
      </div>
    </div>
  );
}
