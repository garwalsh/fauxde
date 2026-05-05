// Chat — message list, plus the selection-driven Sidequest entry point.
// Assistant messages can have a `body` array of {type:'text'|'mark', id?, text}.
// We render marks as <span class="sq-mark"> with a tiny numbered badge.
// Free text selection inside a message also yields a floating "Ask about this" pill.

function MessageUser({ text }) {
  return (
    <div className="flex justify-end mb-6">
      <div className="max-w-[78%] surface-2 border border-line-2 rounded-2xl px-4 py-2.5 text-[15px] text-1 leading-relaxed">
        {text}
      </div>
    </div>
  );
}

function AssistantBody({ message, sidequests, onMarkClick, activeSidequestId, onTextSelect }) {
  // Build sidequest count per mark id
  const sqCount = {};
  sidequests.forEach((s) => {
    sqCount[s.anchorId] = (sqCount[s.anchorId] || 0) + 1;
  });

  const bodyRef = React.useRef(null);

  // Render: marks become spans with hover; plain text honors newlines
  const renderBody = () => {
    if (typeof message.text === "string") {
      return <span>{message.text}</span>;
    }
    return message.body.map((node, i) => {
      if (node.type === "text") {
        // preserve newlines via whitespace-pre-wrap on parent
        return <span key={i}>{node.text}</span>;
      }
      const count = sqCount[node.id] || 0;
      const active = activeSidequestId && sidequests.some((s) => s.id === activeSidequestId && s.anchorId === node.id);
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
            <sup className="ml-0.5 inline-flex items-center justify-center text-[9px] font-medium rounded-full px-1 align-super" style={{ background: "var(--accent)", color: "#1c1b19", minWidth: 14, height: 14 }}>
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
      onMouseUp={(e) => onTextSelect(bodyRef.current, message.id)}
      className="text-[15px] text-1 leading-[1.7] whitespace-pre-wrap"
      style={{ fontFamily: "Inter" }}
    >
      {renderBody()}
    </div>
  );
}

function MessageAssistant({ message, sidequests, onMarkClick, activeSidequestId, onTextSelect, isStreaming }) {
  return (
    <div className="mb-8 fade-up">
      <div className="flex items-start gap-3">
        <div className="mt-0.5 w-7 h-7 rounded-md grid place-items-center" style={{ background: "var(--bg-3)" }}>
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
              <button className="w-7 h-7 grid place-items-center rounded-md hover:bg-app-3 hover:text-1 transition" title="Copy"><IcoCopy size={14} /></button>
              <button className="w-7 h-7 grid place-items-center rounded-md hover:bg-app-3 hover:text-1 transition" title="Retry"><IcoRefresh size={14} /></button>
              <button className="w-7 h-7 grid place-items-center rounded-md hover:bg-app-3 hover:text-1 transition" title="Helpful"><IcoThumbUp size={14} /></button>
              <button className="w-7 h-7 grid place-items-center rounded-md hover:bg-app-3 hover:text-1 transition" title="Not helpful"><IcoThumbDown size={14} /></button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// Floating "Ask about this" pill that appears near a text selection
function SelectionPill({ rect, onClick, onClose }) {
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

function Chat({ messages, sidequests, onMarkClick, activeSidequestId, streamingId, onAskFromSelection, onSubmit }) {
  const [pillRect, setPillRect] = React.useState(null);
  const [pendingSelection, setPendingSelection] = React.useState(null); // { text, messageId, anchorId? }
  const scrollRef = React.useRef(null);

  // Auto scroll to bottom on new message
  React.useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages.length, streamingId]);

  const handleTextSelect = (containerEl, messageId) => {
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
      // ensure selection is within the container
      if (!containerEl.contains(sel.anchorNode)) {
        return;
      }
      const range = sel.getRangeAt(0);
      const rect = range.getBoundingClientRect();
      setPillRect(rect);
      setPendingSelection({ text, messageId });
    }, 10);
  };

  // Hide pill on outside click
  React.useEffect(() => {
    const onDown = (e) => {
      if (e.target.closest && e.target.closest("[data-pill-target]")) return;
      // pill itself is fixed; check via class
      if (e.target.closest && e.target.closest(".surface-2")) return;
      setPillRect(null);
    };
    window.addEventListener("scroll", () => setPillRect(null), true);
    return () => {};
  }, []);

  return (
    <div className="flex-1 flex flex-col h-full min-w-0">
      <div ref={scrollRef} className="flex-1 overflow-y-auto nice-scroll">
        <div className="max-w-[760px] mx-auto px-6 pt-12 pb-32">
          <div className="mb-8">
            <div className="text-[12px] uppercase tracking-[0.1em] text-3 mb-1.5">Conversation</div>
            <h1 className="font-display text-[28px] tracking-tight text-1">Designing a saved-questions sidebar</h1>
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
          <div className="text-center text-[11px] text-3 mt-2">Fauxde can be wrong. Verify important things.</div>
        </div>
      </div>

      <SelectionPill
        rect={pillRect}
        onClick={() => {
          onAskFromSelection(pendingSelection);
          setPillRect(null);
          window.getSelection().removeAllRanges();
        }}
      />
    </div>
  );
}

Object.assign(window, { Chat });
