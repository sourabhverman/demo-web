import { useRef, useEffect, useState, type FormEvent, type KeyboardEvent } from "react";
import { Plus, Send, Mic, Sparkles } from "lucide-react";
import type { ChatMessage } from "~/hooks/use-pwb-state";
import styles from "./discovery-view.module.css";

interface DiscoveryViewProps {
  messages: ChatMessage[];
  onSend: (content: string) => void;
  isTyping: boolean;
}

function formatTime(date: Date) {
  return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

const SUGGESTIONS = [
  "What are the key trends in AI this year?",
  "How do I validate a product idea quickly?",
  "Explain the double diamond design process",
  "What makes a great user onboarding experience?",
];

export function DiscoveryView({ messages, onSend, isTyping }: DiscoveryViewProps) {
  const [input, setInput] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Has user actually started chatting? (ignore the welcome message)
  const hasChat = messages.some((m) => m.role === "user");

  useEffect(() => {
    if (hasChat) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isTyping, hasChat]);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || isTyping) return;
    onSend(trimmed);
    setInput("");
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
    }
  }

  function handleKeyDown(e: KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e as unknown as FormEvent);
    }
  }

  function handleInput() {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 140)}px`;
  }

  function handleSuggestion(text: string) {
    onSend(text);
  }

  return (
    <div className={`${styles.root} ${hasChat ? styles.chatMode : ""}`}>
      {/* ── Idle hero ─────────────────────────── */}
      {!hasChat && (
        <div className={styles.hero}>
          <div className={styles.heroOrb} />
          <p className={styles.heroEyebrow}>AI Discovery</p>
          <h1 className={styles.heroTitle}>Ready when you are.</h1>
          <p className={styles.heroSub}>Ask anything — uncover insights, explore ideas, and find answers.</p>

          <div className={styles.heroInput}>
            <button type="button" className={styles.heroIconBtn} aria-label="Attach">
              <Plus size={18} />
            </button>
            <textarea
              ref={textareaRef}
              className={styles.heroTextarea}
              placeholder="Ask anything…"
              value={input}
              rows={1}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              onInput={handleInput}
            />
            <button type="button" className={styles.heroIconBtn} aria-label="Mic">
              <Mic size={18} />
            </button>
            <button
              type="button"
              className={`${styles.heroSendBtn} ${input.trim() ? styles.active : ""}`}
              onClick={handleSubmit as unknown as () => void}
              disabled={!input.trim()}
              aria-label="Send"
            >
              <Sparkles size={18} />
            </button>
          </div>

          <div className={styles.suggestions}>
            {SUGGESTIONS.map((s) => (
              <button key={s} className={styles.chip} type="button" onClick={() => handleSuggestion(s)}>
                {s}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* ── Chat mode ─────────────────────────── */}
      {hasChat && (
        <>
          <div className={styles.messages}>
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`${styles.messageRow} ${msg.role === "user" ? styles.userRow : styles.botRow}`}
              >
                {msg.role === "assistant" && (
                  <div className={styles.botAvatar}>
                    <Sparkles size={14} />
                  </div>
                )}
                <div className={styles.bubbleWrap}>
                  <div className={`${styles.bubble} ${msg.role === "user" ? styles.userBubble : styles.botBubble}`}>
                    {msg.content}
                  </div>
                  <div className={`${styles.timestamp} ${msg.role === "user" ? styles.tsRight : ""}`}>
                    {formatTime(msg.timestamp)}
                  </div>
                </div>
                {msg.role === "user" && <div className={styles.userAvatar}>You</div>}
              </div>
            ))}

            {isTyping && (
              <div className={`${styles.messageRow} ${styles.botRow}`}>
                <div className={styles.botAvatar}>
                  <Sparkles size={14} />
                </div>
                <div className={styles.typingBubble}>
                  <span className={styles.dot} />
                  <span className={styles.dot} />
                  <span className={styles.dot} />
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          <div className={styles.chatInputWrap}>
            <div className={styles.chatInputBox}>
              <button type="button" className={styles.chatIconBtn} aria-label="Attach">
                <Plus size={16} />
              </button>
              <textarea
                ref={textareaRef}
                className={styles.chatTextarea}
                placeholder="Ask anything…"
                value={input}
                rows={1}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                onInput={handleInput}
              />
              <button type="button" className={styles.chatIconBtn} aria-label="Mic">
                <Mic size={16} />
              </button>
              <button
                type="button"
                className={`${styles.chatSendBtn} ${input.trim() ? styles.active : ""}`}
                onClick={handleSubmit as unknown as () => void}
                disabled={!input.trim() || isTyping}
                aria-label="Send"
              >
                <Send size={15} />
              </button>
            </div>
            <p className={styles.chatHint}>Enter to send · Shift+Enter for new line</p>
          </div>
        </>
      )}
    </div>
  );
}
