"use client";

import * as React from "react";
import {
  IcoCopy,
  IcoRefresh,
  IcoThumbUp,
  IcoThumbDown,
  IcoQuote,
  Logo,
} from "./icons";
import { Composer } from "./composer";
import type { Message, Sidequest } from "@/lib/fixtures";

function MessageUser({ text }: { text: string }) {
  return (
    <div className="flex justify-end mb-6">
      <div className="max-w-[78%] surface-2 border border-line-2 rounded-2xl px-4 py-2.5 text-[15px] text-1 leading-relaxed">
        {text}
      </div>
    </div>
  );
}

type AssistantBodyProps = {
  message: Message;
  sidequests: Sidequest[];
  onMarkClick: (anchorId: string) => void;
  activeSidequestId: string | null;
  onTextSelect: (containerEl: HTMLDivElement | null, messageId: string) => void;
};

function AssistantBody({
  message,
  sidequests,
  onMarkClick,
  activeSidequestId,
  onTextSelect,
}: AssistantBodyProps) {
  const sqCount: Record<string, number> = {};
  sidequests.forEach((s) => {
    sqCount[s.anchorId] = (sqCount[s.anchorId] || 0) + 1;
  });

  const bodyRef = React.useRef<HTMLDivElement | null>(null);

  const renderBody = () => {
    if (message.role !== "assistant") return null;
    if (typeof message.text === "string") {
      return <span>{message.text}</span>;
    }
    if (!message.body) return null;
    return message.body.map((node, i) => {
      if (node.type === "text") {
        return <span key={i}>{node.text}</span>;
      }
      const count = sqCount[node.id] || 0;
      const active =
        activeSidequestId &&
        sidequests.some((s) => s.id === activeSidequestId && s.anchorId === node.id);
      return (
        <span
          key={i}
          data-anchor={node.id}
          data-active={active ? "true" : "false"}
          className="sq-mark"
          onClick={() => onMarkClick(node.id)}
        >
          {node.text}
          {count > 0 && (
            <sup
              className="ml-0.5 inline-flex items-center justify-center text-[9px] font-medium rounded-full px-1 align-super"
              style={{
                background: "var(--accent)",
                color: "#1c1b19",
                minWidth: 14,
                height: 14,
              }}
            >
              {count}
            </sup>
          )}
        </span>
      );
    });
  };

  return (
    <div
      ref={bodyRef}
      onMouseUp={() => onTextSelect(bodyRef.current, message.id)}
      className="text-[15px] text-1 leading-[1.7] whitespace-pre-wrap"
      style={{ fontFamily: "Inter" }}
    >
      {renderBody()}
    </div>
  );
}

type MessageAssistantProps = {
  message: Message;
  sidequests: Sidequest[];
  onMarkClick: (anchorId: string) => void;
  activeSidequestId: string | null;
  onTextSelect: (containerEl: HTMLDivElement | null, messageId: string) => void;
  isStreaming: boolean;
};

function MessageAssistant({
  message,
  sidequests,
  onMarkClick,
  activeSidequestId,
  onTextSelect,
  isStreaming,
}: MessageAssistantProps) {
  return (
    <div className="mb-8 fade-up">
      <div className="flex items-start gap-3">
        <div
          className="mt-0.5 w-7 h-7 rounded-md grid place-items-center"
          style={{ background: "var(--bg-3)" }}
        >
          <Logo size={15} className="accent" />
        </div>
        <div className="flex-1 min-w-0">
          <AssistantBody
            message={message}
            sidequests={sidequests.filter((s) => s.messageId === message.id)}
            onMarkClick={onMarkClick}
            activeSidequestId={activeSidequestId}
            onTextSelect={onTextSelect}
          />
          {isStreaming && <span className="caret accent" />}
          {!isStreaming && (
            <div className="flex items-center gap-1 mt-3 text-3">
              <button
                className="w-7 h-7 grid place-items-center rounded-md hover:bg-app-3 hover:text-1 transition"
                title="Copy"
              >
                <IcoCopy size={14} />
              </button>
              <button
                className="w-7 h-7 grid place-items-center rounded-md hover:bg-app-3 hover:text-1 transition"
                title="Retry"
              >
                <IcoRefresh size={14} />
              </button>
              <button
                className="w-7 h-7 grid place-items-center rounded-md hover:bg-app-3 hover:text-1 transition"
                title="Helpful"
              >
                <IcoThumbUp size={14} />
              </button>
              <button
                className="w-7 h-7 grid place-items-center rounded-md hover:bg-app-3 hover:text-1 transition"
                title="Not helpful"
              >
                <IcoThumbDown size={14} />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function SelectionPill({
  rect,
  onClick,
}: {
  rect: DOMRect | null;
  onClick: () => void;
}) {
  if (!rect) return null;
  return (
    <div
      className="fixed z-40 fade-up"
      style={{
        top: rect.top - 44,
        left: rect.left + rect.width / 2 - 70,
      }}
    >
      <button
        onClick={onClick}
        className="flex items-center gap-1.5 surface-2 border border-line-2 rounded-full px-3 h-9 text-[12.5px] text-1 shadow-xl hover:bg-app-3 transition"
        style={{ background: "var(--bg-3)" }}
      >
        <IcoQuote size={13} className="accent" />
        <span>Ask about this</span>
      </button>
    </div>
  );
}

export type ChatProps = {
  messages: Message[];
  sidequests: Sidequest[];
  onMarkClick: (anchorId: string) => void;
  activeSidequestId: string | null;
  streamingId: string | null;
  onAskFromSelection: (sel: { text: string; messageId: string } | null) => void;
  onSubmit: (text: string) => void;
};

export function Chat({
  messages,
  sidequests,
  onMarkClick,
  activeSidequestId,
  streamingId,
  onAskFromSelection,
  onSubmit,
}: ChatProps) {
  const [pillRect, setPillRect] = React.useState<DOMRect | null>(null);
  const [pendingSelection, setPendingSelection] = React.useState<{
    text: string;
    messageId: string;
  } | null>(null);
  const scrollRef = React.useRef<HTMLDivElement | null>(null);

  React.useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages.length, streamingId]);

  const handleTextSelect = (containerEl: HTMLDivElement | null, messageId: string) => {
    setTimeout(() => {
      const sel = window.getSelection();
      if (!sel || sel.rangeCount === 0 || sel.isCollapsed) {
        setPillRect(null);
        setPendingSelection(null);
        return;
      }
      const text = sel.toString().trim();
      if (text.length < 8) {
        setPillRect(null);
        setPendingSelection(null);
        return;
      }
      if (!containerEl || !containerEl.contains(sel.anchorNode)) {
        return;
      }
      const range = sel.getRangeAt(0);
      const rect = range.getBoundingClientRect();
      setPillRect(rect);
      setPendingSelection({ text, messageId });
    }, 10);
  };

  React.useEffect(() => {
    const onScroll = () => setPillRect(null);
    window.addEventListener("scroll", onScroll, true);
    return () => window.removeEventListener("scroll", onScroll, true);
  }, []);

  return (
    <div className="flex-1 flex flex-col h-full min-w-0">
      <div ref={scrollRef} className="flex-1 overflow-y-auto nice-scroll">
        <div className="max-w-[760px] mx-auto px-6 pt-12 pb-32">
          <div className="mb-8">
            <div className="text-[12px] uppercase tracking-[0.1em] text-3 mb-1.5">
              Conversation
            </div>
            <h1 className="font-display text-[28px] tracking-tight text-1">
              Designing a saved-questions sidebar
            </h1>
          </div>
          {messages.map((m) =>
            m.role === "user" ? (
              <MessageUser key={m.id} text={m.text} />
            ) : (
              <MessageAssistant
                key={m.id}
                message={m}
                sidequests={sidequests}
                onMarkClick={onMarkClick}
                activeSidequestId={activeSidequestId}
                onTextSelect={handleTextSelect}
                isStreaming={streamingId === m.id}
              />
            )
          )}
        </div>
      </div>

      <div className="shrink-0 px-6 pb-6">
        <div className="max-w-[760px] mx-auto">
          <Composer onSubmit={onSubmit} compact />
          <div className="text-center text-[11px] text-3 mt-2">
            Fauxde can be wrong. Verify important things.
          </div>
        </div>
      </div>

      <SelectionPill
        rect={pillRect}
        onClick={() => {
          onAskFromSelection(pendingSelection);
          setPillRect(null);
          window.getSelection()?.removeAllRanges();
        }}
      />
    </div>
  );
}
