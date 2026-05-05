// Main app shell — routes between views, owns sidequests state, hosts tweaks panel.

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "sidebarMode": "full",
  "theme": "dark",
  "accent": "#d97757",
  "showSidequestsRail": true,
  "density": "comfy"
}/*EDITMODE-END*/;

function Home({ onSubmit }) {
  return (
    <div className="flex-1 flex flex-col items-center justify-center px-6">
      <div className="w-full max-w-[680px]">
        <div className="text-center mb-10">
          <div className="flex items-center justify-center gap-3 mb-2">
            <Logo size={28} className="accent" />
            <h1 className="font-display text-[44px] tracking-tight text-1" style={{ fontWeight: 400 }}>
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

function App() {
  const [tweaks, setTweak] = window.useTweaks
    ? window.useTweaks(TWEAK_DEFAULTS)
    : [TWEAK_DEFAULTS, () => {}];

  // Apply theme + accent to root via CSS vars
  React.useEffect(() => {
    document.documentElement.setAttribute("data-theme", tweaks.theme);
    document.documentElement.style.setProperty("--accent", tweaks.accent);
    document.documentElement.style.setProperty("--highlight", hexA(tweaks.accent, 0.22));
    document.documentElement.style.setProperty("--highlight-strong", hexA(tweaks.accent, 0.38));
  }, [tweaks.theme, tweaks.accent]);

  const [view, setView] = React.useState("chat"); // home | chat | projects | project
  const [chatId, setChatId] = React.useState("c1");
  const [projectId, setProjectId] = React.useState(null);

  // Conversation state
  const [messages, setMessages] = React.useState(DEMO_CONVERSATION.messages);
  const [streamingId, setStreamingId] = React.useState(null);

  // Sidequests
  const [sidequests, setSidequests] = React.useState([]);
  const [activeSidequestId, setActiveSidequestId] = React.useState(null);
  const [pendingQuote, setPendingQuote] = React.useState(null);
  const [railOpen, setRailOpen] = React.useState(true);

  const sendMessage = (text) => {
    const userId = "u" + Date.now();
    const asstId = "a" + Date.now();
    setMessages((ms) => [...ms, { id: userId, role: "user", text }]);
    if (view === "home") setView("chat");
    // Stream a canned response
    const reply = CANNED_RESPONSES[Math.floor(Math.random() * CANNED_RESPONSES.length)];
    setMessages((ms) => [...ms, { id: asstId, role: "assistant", text: "" }]);
    setStreamingId(asstId);
    streamInto(asstId, reply, (full) => {
      setMessages((ms) => ms.map((m) => (m.id === asstId ? { ...m, text: full } : m)));
    }, () => setStreamingId(null));
  };

  const streamInto = (id, full, onTick, onDone) => {
    let i = 0;
    const step = () => {
      i = Math.min(full.length, i + Math.max(2, Math.floor(Math.random() * 6)));
      onTick(full.slice(0, i));
      if (i < full.length) setTimeout(step, 18 + Math.random() * 30);
      else onDone && onDone();
    };
    step();
  };

  const askFromSelection = (sel) => {
    if (!sel) return;
    setRailOpen(true);
    // Find anchor: did the selection happen inside a marked span? (data-anchor attr)
    const node = window.getSelection && window.getSelection().anchorNode;
    let anchorId = null;
    if (node) {
      let el = node.nodeType === 1 ? node : node.parentElement;
      while (el && el.dataset && !el.dataset.anchor) el = el.parentElement;
      if (el && el.dataset && el.dataset.anchor) anchorId = el.dataset.anchor;
    }
    if (!anchorId) anchorId = "free-" + Date.now();
    setPendingQuote({ ...sel, anchorId });
  };

  const submitSidequest = (question) => {
    if (!pendingQuote) return;
    const sqId = "sq" + Date.now();
    const newSq = {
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
    streamInto(sqId, reply,
      (full) => setSidequests((arr) => arr.map((s) => s.id === sqId ? { ...s, answer: full } : s)),
      () => setSidequests((arr) => arr.map((s) => s.id === sqId ? { ...s, streaming: false } : s))
    );
  };

  const handleNav = (action) => {
    if (action === "new") {
      setView("home");
    } else if (action === "projects") {
      setView("projects");
    } else if (action === "chats" || action === "search" || action === "code" || action === "library") {
      setView("chat"); // canned: just route to chat for these in this prototype
    }
  };

  const handlePickChat = (id) => {
    setChatId(id);
    setView("chat");
  };

  const sidebarMode = tweaks.sidebarMode;

  return (
    <div className="h-full flex bg-app text-1 relative">
      <Sidebar
        mode={sidebarMode}
        view={view === "project" ? "projects" : view}
        currentChatId={chatId}
        onNav={handleNav}
        onPickChat={handlePickChat}
        onCollapse={() => setTweak({ sidebarMode: "icon" })}
        onExpand={() => setTweak({ sidebarMode: "full" })}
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
            project={PROJECTS.find((p) => p.id === projectId)}
            onBack={() => setView("projects")}
            onSubmit={(t) => { setView("chat"); sendMessage(t); }}
          />
        )}

        {/* Sidequests rail — only on chat view */}
        {view === "chat" && railOpen && tweaks.showSidequestsRail && (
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

        {/* Floating button to reopen rail */}
        {view === "chat" && !railOpen && tweaks.showSidequestsRail && (
          <button
            onClick={() => setRailOpen(true)}
            className="fixed top-3 right-3 z-30 flex items-center gap-1.5 surface-2 border border-line-2 rounded-md px-2.5 h-9 text-[12.5px] text-1 hover:bg-app-3 transition"
            title="Open sidequests"
          >
            <IcoBranch size={14} className="accent" />
            <span>Sidequests</span>
            {sidequests.length > 0 && (
              <span className="text-[10.5px] rounded-full px-1.5 py-px" style={{ background: "var(--accent)", color: "#1c1b19" }}>{sidequests.length}</span>
            )}
          </button>
        )}
      </main>

      {/* Tweaks panel */}
      {window.TweaksPanel && (
        <TweaksPanel title="Tweaks">
          <TweakSection title="Layout">
            <TweakRadio
              label="Sidebar"
              value={tweaks.sidebarMode}
              options={[{ value: "full", label: "Full" }, { value: "icon", label: "Icons" }, { value: "hidden", label: "Hidden" }]}
              onChange={(v) => setTweak({ sidebarMode: v })}
            />
            <TweakToggle label="Sidequests rail" value={tweaks.showSidequestsRail} onChange={(v) => setTweak({ showSidequestsRail: v })} />
          </TweakSection>
          <TweakSection title="Theme">
            <TweakRadio
              label="Mode"
              value={tweaks.theme}
              options={[{ value: "dark", label: "Dark" }, { value: "light", label: "Light" }]}
              onChange={(v) => setTweak({ theme: v })}
            />
            <TweakColor
              label="Accent"
              value={tweaks.accent}
              options={["#d97757", "#7a9e8e", "#9489c4", "#c9b387", "#5b8cc4"]}
              onChange={(v) => setTweak({ accent: v })}
            />
          </TweakSection>
        </TweaksPanel>
      )}
    </div>
  );
}

// hex + alpha → rgba()
function hexA(hex, a) {
  const h = hex.replace("#", "");
  const r = parseInt(h.slice(0, 2), 16);
  const g = parseInt(h.slice(2, 4), 16);
  const b = parseInt(h.slice(4, 6), 16);
  return `rgba(${r},${g},${b},${a})`;
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
