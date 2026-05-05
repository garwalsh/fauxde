"use client";

import * as React from "react";
import { Logo, IcoBranch } from "@/components/icons";
import { Sidebar, type SidebarMode, type SidebarAction } from "@/components/sidebar";
import { Composer, SuggestionChips } from "@/components/composer";
import { Chat } from "@/components/chat";
import { SidequestsPanel } from "@/components/sidequests";
import { ProjectsList, ProjectDetail } from "@/components/projects";
import {
  DEMO_CONVERSATION,
  CANNED_RESPONSES,
  SIDEQUEST_ANSWERS,
  PROJECTS,
  type Message,
  type Sidequest,
  type PendingQuote,
} from "@/lib/fixtures";

type View = "home" | "chat" | "projects" | "project";

function Home({ onSubmit }: { onSubmit: (text: string) => void }) {
  return (
    <div className="flex-1 flex flex-col items-center justify-center px-6">
      <div className="w-full max-w-[680px]">
        <div className="text-center mb-10">
          <div className="flex items-center justify-center gap-3 mb-2">
            <Logo size={28} className="accent" />
            <h1
              className="font-display text-[44px] tracking-tight text-1"
              style={{ fontWeight: 400 }}
            >
              Afternoon, Sam
            </h1>
          </div>
          <div className="text-[14px] text-3">Wednesday, May 5</div>
        </div>
        <Composer onSubmit={onSubmit} />
        <SuggestionChips onPick={onSubmit} />
      </div>
    </div>
  );
}

export default function App() {
  const sidebarMode: SidebarMode = "full";
  const showSidequestsRail = true;

  const [view, setView] = React.useState<View>("chat");
  const [chatId, setChatId] = React.useState("c1");
  const [projectId, setProjectId] = React.useState<string | null>(null);

  const [messages, setMessages] = React.useState<Message[]>(DEMO_CONVERSATION.messages);
  const [streamingId, setStreamingId] = React.useState<string | null>(null);

  const [sidequests, setSidequests] = React.useState<Sidequest[]>([]);
  const [activeSidequestId, setActiveSidequestId] = React.useState<string | null>(null);
  const [pendingQuote, setPendingQuote] = React.useState<PendingQuote | null>(null);
  const [railOpen, setRailOpen] = React.useState(true);

  const [currentSidebarMode, setCurrentSidebarMode] = React.useState<SidebarMode>(sidebarMode);

  const streamInto = (
    _id: string,
    full: string,
    onTick: (text: string) => void,
    onDone?: () => void
  ) => {
    let i = 0;
    const step = () => {
      i = Math.min(full.length, i + Math.max(2, Math.floor(Math.random() * 6)));
      onTick(full.slice(0, i));
      if (i < full.length) setTimeout(step, 18 + Math.random() * 30);
      else onDone && onDone();
    };
    step();
  };

  const sendMessage = (text: string) => {
    const userId = "u" + Date.now();
    const asstId = "a" + Date.now();
    setMessages((ms) => [...ms, { id: userId, role: "user", text }]);
    if (view === "home") setView("chat");
    const reply = CANNED_RESPONSES[Math.floor(Math.random() * CANNED_RESPONSES.length)];
    setMessages((ms) => [...ms, { id: asstId, role: "assistant", text: "" }]);
    setStreamingId(asstId);
    streamInto(
      asstId,
      reply,
      (full) =>
        setMessages((ms) =>
          ms.map((m) => (m.id === asstId ? ({ ...m, text: full } as Message) : m))
        ),
      () => setStreamingId(null)
    );
  };

  const askFromSelection = (sel: { text: string; messageId: string } | null) => {
    if (!sel) return;
    setRailOpen(true);
    const node = window.getSelection && window.getSelection()?.anchorNode;
    let anchorId: string | null = null;
    if (node) {
      let el: HTMLElement | null =
        node.nodeType === 1 ? (node as HTMLElement) : node.parentElement;
      while (el && !el.dataset?.anchor) el = el.parentElement;
      if (el && el.dataset && el.dataset.anchor) anchorId = el.dataset.anchor;
    }
    if (!anchorId) anchorId = "free-" + Date.now();
    setPendingQuote({ ...sel, anchorId });
  };

  const submitSidequest = (question: string) => {
    if (!pendingQuote) return;
    const sqId = "sq" + Date.now();
    const newSq: Sidequest = {
      id: sqId,
      messageId: pendingQuote.messageId,
      anchorId: pendingQuote.anchorId,
      quote: pendingQuote.text,
      question,
      answer: "",
      streaming: true,
    };
    setSidequests((s) => [...s, newSq]);
    setActiveSidequestId(sqId);
    setPendingQuote(null);

    const reply = SIDEQUEST_ANSWERS[Math.floor(Math.random() * SIDEQUEST_ANSWERS.length)];
    streamInto(
      sqId,
      reply,
      (full) =>
        setSidequests((arr) => arr.map((s) => (s.id === sqId ? { ...s, answer: full } : s))),
      () =>
        setSidequests((arr) =>
          arr.map((s) => (s.id === sqId ? { ...s, streaming: false } : s))
        )
    );
  };

  const handleNav = (action: SidebarAction) => {
    if (action === "new") {
      setView("home");
    } else if (action === "projects") {
      setView("projects");
    } else if (
      action === "chats" ||
      action === "search" ||
      action === "code" ||
      action === "library"
    ) {
      setView("chat");
    }
  };

  const handlePickChat = (id: string) => {
    setChatId(id);
    setView("chat");
  };

  return (
    <div className="h-full flex bg-app text-1 relative">
      <Sidebar
        mode={currentSidebarMode}
        view={view === "project" ? "projects" : view}
        currentChatId={chatId}
        onNav={handleNav}
        onPickChat={handlePickChat}
        onCollapse={() => setCurrentSidebarMode("icon")}
        onExpand={() => setCurrentSidebarMode("full")}
      />

      <main className="flex-1 flex min-w-0">
        {view === "home" && <Home onSubmit={sendMessage} />}
        {view === "chat" && (
          <Chat
            messages={messages}
            sidequests={sidequests}
            onMarkClick={(anchorId) => {
              const sq = sidequests.find((s) => s.anchorId === anchorId);
              if (sq) setActiveSidequestId(sq.id);
              setRailOpen(true);
            }}
            activeSidequestId={activeSidequestId}
            streamingId={streamingId}
            onAskFromSelection={askFromSelection}
            onSubmit={sendMessage}
          />
        )}
        {view === "projects" && (
          <ProjectsList
            onOpen={(id) => {
              setProjectId(id);
              setView("project");
            }}
          />
        )}
        {view === "project" && projectId && (
          <ProjectDetail
            project={PROJECTS.find((p) => p.id === projectId)!}
            onBack={() => setView("projects")}
            onSubmit={(t) => {
              setView("chat");
              sendMessage(t);
            }}
          />
        )}

        {view === "chat" && railOpen && showSidequestsRail && (
          <SidequestsPanel
            sidequests={sidequests}
            pendingQuote={pendingQuote}
            onSubmitNew={submitSidequest}
            onCancelNew={() => setPendingQuote(null)}
            activeId={activeSidequestId}
            onSelect={(id) => setActiveSidequestId(id)}
            onDelete={(id) => setSidequests((arr) => arr.filter((s) => s.id !== id))}
            onClose={() => setRailOpen(false)}
          />
        )}

        {view === "chat" && !railOpen && showSidequestsRail && (
          <button
            onClick={() => setRailOpen(true)}
            className="fixed top-3 right-3 z-30 flex items-center gap-1.5 surface-2 border border-line-2 rounded-md px-2.5 h-9 text-[12.5px] text-1 hover:bg-app-3 transition"
            title="Open sidequests"
          >
            <IcoBranch size={14} className="accent" />
            <span>Sidequests</span>
            {sidequests.length > 0 && (
              <span
                className="text-[10.5px] rounded-full px-1.5 py-px"
                style={{ background: "var(--accent)", color: "#1c1b19" }}
              >
                {sidequests.length}
              </span>
            )}
          </button>
        )}
      </main>
    </div>
  );
}
