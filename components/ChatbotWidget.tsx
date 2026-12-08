"use client";

import { useState, useRef, useEffect, useContext } from "react";
import { m as motion, AnimatePresence } from "framer-motion";
import { X, Send, Loader2, RotateCcw, ChevronDown } from "lucide-react";
import ReactMarkdown from "react-markdown";
import { DashboardContext } from "@/context/DashboardContext";

// ─── Types ────────────────────────────────────────────────────────────────────

type Message = {
  role: "user" | "assistant";
  content: string;
  streaming?: boolean;
};

// ─── Styles ───────────────────────────────────────────────────────────────────

const S = {
  overlay: {
    position: "fixed" as const,
    bottom: "88px",
    right: "max(16px, env(safe-area-inset-right))",
    zIndex: 9999,
    width: "min(360px, calc(100vw - 32px))",
    maxHeight: "min(520px, calc(100dvh - 120px))",
    display: "flex",
    flexDirection: "column" as const,
    borderRadius: "16px",
    overflow: "hidden",
    background: "var(--c-surface)",
    border: "1px solid rgba(14,92,82,0.18)",
    boxShadow: "0 24px 60px rgba(0,0,0,0.6), 0 0 0 1px rgba(14,92,82,0.06)",
  },
  header: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    padding: "14px 16px",
    background: "var(--c-surface)",
    borderBottom: "1px solid rgba(14,92,82,0.12)",
    flexShrink: 0,
  },
  headerIcon: {
    width: "32px",
    height: "32px",
    borderRadius: "8px",
    background: "color-mix(in srgb, var(--c-pri) 12%, transparent)",
    border: "1px solid rgba(14,92,82,0.22)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  messages: {
    flex: 1,
    overflowY: "auto" as const,
    padding: "14px 14px 8px",
    display: "flex",
    flexDirection: "column" as const,
    gap: "10px",
    scrollbarWidth: "none" as const,
  },
  bubble: (role: "user" | "assistant") => ({
    maxWidth: "88%",
    alignSelf: role === "user" ? "flex-end" : ("flex-start" as const),
    padding: "9px 13px",
    borderRadius: role === "user" ? "12px 12px 3px 12px" : "12px 12px 12px 3px",
    fontSize: "0.8rem",
    lineHeight: "1.6",
    background: role === "user" ? "color-mix(in srgb, var(--c-pri) 15%, transparent)" : "color-mix(in srgb, var(--c-ink) 4%, transparent)",
    border: role === "user" ? "1px solid rgba(14,92,82,0.25)" : "1px solid rgba(0,0,0,0.07)",
    color: role === "user" ? "var(--c-ink2)" : "var(--c-ink2)",
    wordBreak: "break-word" as const,
  }),
  inputRow: {
    display: "flex",
    alignItems: "flex-end",
    gap: "8px",
    padding: "12px 14px",
    borderTop: "1px solid rgba(14,92,82,0.1)",
    background: "var(--c-surface)",
    flexShrink: 0,
  },
  textarea: {
    flex: 1,
    resize: "none" as const,
    background: "color-mix(in srgb, var(--c-ink) 4%, transparent)",
    border: "1px solid rgba(14,92,82,0.18)",
    borderRadius: "10px",
    color: "var(--c-ink)",
    fontSize: "0.8rem",
    padding: "9px 12px",
    outline: "none",
    lineHeight: "1.5",
    maxHeight: "96px",
    overflowY: "auto" as const,
    fontFamily: "inherit",
    scrollbarWidth: "none" as const,
  },
  sendBtn: (disabled: boolean) => ({
    width: "36px",
    height: "36px",
    borderRadius: "10px",
    border: "none",
    cursor: disabled ? "not-allowed" : "pointer",
    background: disabled ? "color-mix(in srgb, var(--c-pri) 8%, transparent)" : "color-mix(in srgb, var(--c-pri) 85%, transparent)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
    transition: "background 0.2s",
  }),
  fab: {
    position: "fixed" as const,
    bottom: "max(16px, env(safe-area-inset-bottom))",
    right: "max(16px, env(safe-area-inset-right))",
    zIndex: 9999,
    width: "52px",
    height: "52px",
    borderRadius: "50%",
    border: "1.5px solid rgba(14,92,82,0.35)",
    background: "var(--c-surface)",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    boxShadow: "0 8px 24px rgba(0,0,0,0.55), 0 0 0 1px rgba(14,92,82,0.08)",
  },
};

// ─── Markdown styles (injected once) ─────────────────────────────────────────

const MD_STYLE = `
  .chat-md p { margin: 0 0 6px 0; }
  .chat-md p:last-child { margin-bottom: 0; }
  .chat-md strong { color: #037f4c; font-weight: 600; }
  .chat-md em { color: #66736F; font-style: italic; }
  .chat-md ul { margin: 4px 0 6px 0; padding-left: 16px; }
  .chat-md ol { margin: 4px 0 6px 0; padding-left: 16px; }
  .chat-md li { margin-bottom: 3px; }
  .chat-md code {
    background: rgba(14,92,82,0.12);
    border: 1px solid rgba(14,92,82,0.2);
    border-radius: 4px;
    padding: 1px 5px;
    font-size: 0.75rem;
    color: #037f4c;
    font-family: monospace;
  }
  .chat-md pre {
    background: rgba(0,0,0,0.3);
    border: 1px solid rgba(14,92,82,0.15);
    border-radius: 8px;
    padding: 10px 12px;
    overflow-x: auto;
    margin: 6px 0;
  }
  .chat-md pre code {
    background: none;
    border: none;
    padding: 0;
    color: #66736F;
  }
  .chat-md h1, .chat-md h2, .chat-md h3 {
    color: #14201E;
    font-weight: 700;
    margin: 8px 0 4px 0;
    font-size: 0.85rem;
  }
  .chat-md blockquote {
    border-left: 2px solid rgba(14,92,82,0.4);
    padding-left: 10px;
    margin: 4px 0;
    color: #5C6B67;
  }
  .chat-md a { color: #0E5C52; text-decoration: underline; }
  .chat-md hr { border-color: rgba(14,92,82,0.15); margin: 8px 0; }
`;

// ─── Suggestions ──────────────────────────────────────────────────────────────

const SUGGESTIONS = {
  hr: [
    "Show top candidates per position",
    "Find candidates for Backend Developer",
    "How do I create a new job posting?",
  ],
  candidate: [
    "How do I analyze my resume?",
    "How do I apply for jobs here?",
    "What is an ATS Score?",
  ],
};

// ─── Robot SVG ────────────────────────────────────────────────────────────────

function RobotIcon({ size = 24, color = "var(--c-pri)" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <rect x="5" y="8" width="14" height="10" rx="3" stroke={color} strokeWidth="1.6" />
      <rect x="9" y="11" width="2" height="2" rx="0.5" fill={color} />
      <rect x="13" y="11" width="2" height="2" rx="0.5" fill={color} />
      <path d="M9 16h6" stroke={color} strokeWidth="1.4" strokeLinecap="round" />
      <path d="M12 8V5" stroke={color} strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="12" cy="4.5" r="1" fill={color} />
      <path d="M5 13H3" stroke={color} strokeWidth="1.6" strokeLinecap="round" />
      <path d="M21 13h-2" stroke={color} strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

// ─── Typing dots ──────────────────────────────────────────────────────────────

function TypingDots() {
  return (
    <div style={{ display: "flex", gap: "4px", padding: "4px 2px" }}>
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          style={{
            width: "5px",
            height: "5px",
            borderRadius: "50%",
            background: "var(--c-pri)",
            display: "block",
          }}
          animate={{ opacity: [0.3, 1, 0.3] }}
          transition={{ duration: 1.1, repeat: Infinity, delay: i * 0.2 }}
        />
      ))}
    </div>
  );
}

// ─── Streaming text hook ──────────────────────────────────────────────────────

/**
 * Simulated typewriter effect for AI responses.
 * Appears gradually in word chunks, not per character,
 * so it feels natural and not too slow.
 */
function useStreamText(fullText: string, active: boolean) {
  const [displayed, setDisplayed] = useState("");

  useEffect(() => {
    if (!active || !fullText) {
      setDisplayed(fullText);
      return;
    }

    setDisplayed("");
    // Split every ~3 characters so streaming feels smooth
    const chunks: string[] = [];
    for (let i = 0; i < fullText.length; i += 3) {
      chunks.push(fullText.slice(i, i + 3));
    }

    let idx = 0;
    // Start slow, then speed up based on text length
    const baseDelay = Math.max(8, Math.min(20, 1200 / fullText.length));

    const tick = () => {
      if (idx >= chunks.length) return;
      setDisplayed((prev) => prev + chunks[idx]);
      idx++;
      setTimeout(tick, baseDelay);
    };

    const t = setTimeout(tick, 60); // short delay before starting
    return () => clearTimeout(t);
  }, [fullText, active]);

  return displayed;
}

// ─── Streaming bubble ─────────────────────────────────────────────────────────

function AssistantBubble({ content, streaming }: { content: string; streaming: boolean }) {
  const displayed = useStreamText(content, streaming);
  const text = streaming ? displayed : content;

  return (
    <div style={S.bubble("assistant")} className="chat-md">
      <ReactMarkdown>{text}</ReactMarkdown>
      {streaming && displayed.length < content.length && (
        <span
          style={{
            display: "inline-block",
            width: "6px",
            height: "13px",
            background: "var(--c-pri)",
            borderRadius: "2px",
            marginLeft: "2px",
            verticalAlign: "middle",
            animation: "blink 0.7s step-end infinite",
          }}
        />
      )}
    </div>
  );
}

// ─── Main component ───────────────────────────────────────────────────────────

export function ChatbotWidget() {
  const { token, user } = useContext(DashboardContext);
  const role = (user?.role ?? "candidate") as "hr" | "candidate";

  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Inject CSS sekali
  useEffect(() => {
    if (document.getElementById("chat-md-style")) return;
    const style = document.createElement("style");
    style.id = "chat-md-style";
    style.textContent =
      MD_STYLE +
      `@keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }`;
    document.head.appendChild(style);
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  useEffect(() => {
    if (open) setTimeout(() => textareaRef.current?.focus(), 200);
  }, [open]);

  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInput(e.target.value);
    const el = e.target;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 96)}px`;
  };

  const sendMessage = async (text?: string) => {
    const msg = (text ?? input).trim();
    if (!msg || loading) return;

    const userMsg: Message = { role: "user", content: msg };
    const nextHistory = [...messages, userMsg];

    setMessages(nextHistory);
    setInput("");
    if (textareaRef.current) textareaRef.current.style.height = "auto";
    setLoading(true);

    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/chat`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          message: msg,
          conversationHistory: messages.map((m) => ({
            role: m.role,
            content: m.content,
          })),
        }),
      });

      if (!res.ok) throw new Error("API error");

      const data = (await res.json()) as { reply: string };

      // Add the message with the streaming=true flag
      setMessages([
        ...nextHistory,
        { role: "assistant", content: data.reply, streaming: true },
      ]);

      // After the animation finishes (~text length * delay), turn off the streaming flag
      const estimatedDuration =
        Math.max(800, Math.ceil(data.reply.length / 3) * Math.max(8, Math.min(20, 1200 / data.reply.length))) + 200;

      setTimeout(() => {
        setMessages((prev) =>
          prev.map((m, i) =>
            i === prev.length - 1 ? { ...m, streaming: false } : m
          )
        );
      }, estimatedDuration);
    } catch {
      setMessages([
        ...nextHistory,
        {
          role: "assistant",
          content: "Sorry, something went wrong. Please try again.",
          streaming: false,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      void sendMessage();
    }
  };

  const resetChat = () => setMessages([]);
  const suggestions = SUGGESTIONS[role];

  return (
    <>
      {/* ── FAB ── */}
      <motion.button
        data-chatbot-fab
        style={S.fab}
        onClick={() => setOpen((v) => !v)}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.94 }}
        aria-label="Buka chatbot"
        title="AI Assistant"
      >
        <AnimatePresence mode="wait" initial={false}>
          {open ? (
            <motion.span
              key="close"
              initial={{ opacity: 0, rotate: -45, scale: 0.7 }}
              animate={{ opacity: 1, rotate: 0, scale: 1 }}
              exit={{ opacity: 0, rotate: 45, scale: 0.7 }}
              transition={{ duration: 0.18 }}
            >
              <ChevronDown size={20} color="var(--c-pri)" />
            </motion.span>
          ) : (
            <motion.span
              key="bot"
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.7 }}
              transition={{ duration: 0.18 }}
            >
              <RobotIcon size={22} />
            </motion.span>
          )}
        </AnimatePresence>

        {!open && (
          <motion.span
            style={{
              position: "absolute",
              inset: 0,
              borderRadius: "50%",
              border: "1.5px solid rgba(14,92,82,0.4)",
              pointerEvents: "none",
            }}
            animate={{ scale: [1, 1.45], opacity: [0.5, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeOut" }}
          />
        )}
      </motion.button>

      {/* ── Chat Panel ── */}
      <AnimatePresence>
        {open && (
          <motion.div
            style={S.overlay}
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Header */}
            <div style={S.header}>
              <div style={S.headerIcon}>
                <RobotIcon size={16} />
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: "0.82rem", fontWeight: 700, color: "var(--c-ink)", lineHeight: 1 }}>
                  AI Assistant
                </div>
                <div style={{ fontSize: "0.65rem", color: "var(--c-muted)", marginTop: "2px" }}>
                  {role === "hr" ? "HR · Hiring & Candidates" : "Candidate · Career & Applications"}
                </div>
              </div>
              <div style={{ display: "flex", gap: "4px" }}>
                {messages.length > 0 && (
                  <button
                    onClick={resetChat}
                    title="Reset conversation"
                    style={{
                      background: "none",
                      border: "none",
                      cursor: "pointer",
                      padding: "4px",
                      borderRadius: "6px",
                      color: "var(--c-muted)",
                      display: "flex",
                    }}
                  >
                    <RotateCcw size={13} />
                  </button>
                )}
                <button
                  onClick={() => setOpen(false)}
                  title="Close"
                  style={{
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    padding: "4px",
                    borderRadius: "6px",
                    color: "var(--c-muted)",
                    display: "flex",
                  }}
                >
                  <X size={14} />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div style={S.messages}>
              {messages.length === 0 && (
                <div style={{ padding: "4px 0 8px" }}>
                  <div style={{ textAlign: "center", marginBottom: "16px" }}>
                    <div
                      style={{
                        width: "44px",
                        height: "44px",
                        borderRadius: "12px",
                        background: "color-mix(in srgb, var(--c-pri) 10%, transparent)",
                        border: "1px solid rgba(14,92,82,0.2)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        margin: "0 auto 10px",
                      }}
                    >
                      <RobotIcon size={22} />
                    </div>
                    <div style={{ fontSize: "0.82rem", fontWeight: 700, color: "var(--c-ink2)", marginBottom: "4px" }}>
                      Hi! How can I help you?
                    </div>
                    <div style={{ fontSize: "0.72rem", color: "var(--c-muted)" }}>
                      Tanya seputar platform atau{" "}
                      {role === "hr" ? "candidate data" : "your career"}
                    </div>
                  </div>

                  <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                    {suggestions.map((s) => (
                      <button
                        key={s}
                        onClick={() => void sendMessage(s)}
                        style={{
                          textAlign: "left",
                          background: "color-mix(in srgb, var(--c-ink) 3%, transparent)",
                          border: "1px solid rgba(14,92,82,0.13)",
                          borderRadius: "9px",
                          padding: "8px 12px",
                          fontSize: "0.75rem",
                          color: "var(--c-muted)",
                          cursor: "pointer",
                          transition: "background 0.15s, color 0.15s",
                          lineHeight: 1.4,
                        }}
                        onMouseEnter={(e) => {
                          (e.currentTarget as HTMLButtonElement).style.background = "color-mix(in srgb, var(--c-pri) 8%, transparent)";
                          (e.currentTarget as HTMLButtonElement).style.color = "var(--c-muted2)";
                        }}
                        onMouseLeave={(e) => {
                          (e.currentTarget as HTMLButtonElement).style.background = "color-mix(in srgb, var(--c-ink) 3%, transparent)";
                          (e.currentTarget as HTMLButtonElement).style.color = "var(--c-muted)";
                        }}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {messages.map((m, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.18 }}
                  style={{ display: "flex", flexDirection: "column" }}
                >
                  {m.role === "assistant" ? (
                    <AssistantBubble
                      content={m.content}
                      streaming={m.streaming ?? false}
                    />
                  ) : (
                    <div style={S.bubble("user")}>{m.content}</div>
                  )}
                </motion.div>
              ))}

              {loading && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  style={{
                    alignSelf: "flex-start",
                    background: "color-mix(in srgb, var(--c-ink) 4%, transparent)",
                    border: "1px solid rgba(0,0,0,0.07)",
                    borderRadius: "12px 12px 12px 3px",
                    padding: "8px 12px",
                  }}
                >
                  <TypingDots />
                </motion.div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div style={S.inputRow}>
              <textarea
                ref={textareaRef}
                value={input}
                onChange={handleInputChange}
                onKeyDown={handleKeyDown}
                placeholder="Type a message… (Enter to send)"
                rows={1}
                style={S.textarea}
                disabled={loading}
              />
              <button
                onClick={() => void sendMessage()}
                disabled={!input.trim() || loading}
                style={S.sendBtn(!input.trim() || loading)}
                aria-label="Send message"
              >
                {loading ? (
                  <Loader2 size={15} color="var(--c-pri)" className="animate-spin" />
                ) : (
                  <Send size={15} color={!input.trim() ? "var(--c-muted)" : "#fff"} />
                )}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}