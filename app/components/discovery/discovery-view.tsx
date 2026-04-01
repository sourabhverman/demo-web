import { useRef, useEffect, useState, type FormEvent, type KeyboardEvent } from "react";
import { Compass, Send } from "lucide-react";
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

export function DiscoveryView({ messages, onSend, isTyping }: DiscoveryViewProps) {
  const [input, setInput] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || isTyping) return;
    onSend(trimmed);
    setInput("");
    if (textareaRef.current) textareaRef.current.style.height = "auto";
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
    el.style.height = `${Math.min(el.scrollHeight, 120)}px`;
  }

  return (
    <div className={styles.root}>
      <div className={styles.header}>
        <div className={styles.headerRow}>
          <div className={styles.headerIcon}>
            <Compass size={18} />
          </div>
          <h2 className={styles.headerTitle}>Discovery</h2>
        </div>
        <p className={styles.headerSub}>AI-powered exploration to uncover insights and answers</p>
      </div>

      <div className={styles.messages}>
        {messages.map((msg) => (
          <div key={msg.id} className={`${styles.messageRow} ${msg.role === "user" ? styles.user : ""}`}>
            <div className={`${styles.avatar} ${msg.role === "user" ? styles.user : styles.bot}`}>
              {msg.role === "user" ? "AM" : "P"}
            </div>
            <div>
              <div className={`${styles.bubble} ${msg.role === "user" ? styles.user : styles.bot}`}>
                {msg.content}
              </div>
              <div className={styles.timestamp}>{formatTime(msg.timestamp)}</div>
            </div>
          </div>
        ))}

        {isTyping && (
          <div className={styles.typingRow}>
            <div className={`${styles.avatar} ${styles.bot}`}>P</div>
            <div className={styles.typingBubble}>
              <div className={styles.dot} />
              <div className={styles.dot} />
              <div className={styles.dot} />
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      <div className={styles.inputArea}>
        <form className={styles.inputForm} onSubmit={handleSubmit}>
          <textarea
            ref={textareaRef}
            className={styles.inputBox}
            placeholder="Ask anything to discover insights..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            onInput={handleInput}
            rows={1}
          />
          <button type="submit" className={styles.sendBtn} disabled={!input.trim() || isTyping}>
            <Send size={16} />
          </button>
        </form>
        <div className={styles.inputHint}>Press Enter to send · Shift+Enter for new line</div>
      </div>
    </div>
  );
}
