import { useRef, useEffect, useState, useCallback } from "react";
import { Send, Bot } from "lucide-react";
import type { StudioChatMessage } from "~/hooks/use-studio-state";
import styles from "./studio-ai-chat.module.css";

interface StudioAiChatProps {
  messages: StudioChatMessage[];
  isTyping: boolean;
  onSend: (message: string) => void;
}

function MessageBubble({ message }: { message: StudioChatMessage }) {
  const isUser = message.role === "user";
  return (
    <div className={`${styles.bubble} ${isUser ? styles.userBubble : styles.aiBubble}`}>
      {!isUser && (
        <div className={styles.aiAvatar}>
          <Bot size={12} />
        </div>
      )}
      <div className={`${styles.bubbleContent} ${isUser ? styles.userContent : styles.aiContent}`}>
        {message.content.split("\n").map((line, i) => (
          <span key={i}>
            {line.startsWith("• ") || line.startsWith("- ") ? (
              <span className={styles.bulletLine}>{line}</span>
            ) : line.match(/^\d+\./) ? (
              <span className={styles.numberedLine}>{line}</span>
            ) : line.startsWith("**") && line.endsWith("**") ? (
              <strong>{line.slice(2, -2)}</strong>
            ) : (
              line
            )}
            {i < message.content.split("\n").length - 1 && <br />}
          </span>
        ))}
      </div>
    </div>
  );
}

export function StudioAiChat({ messages, isTyping, onSend }: StudioAiChatProps) {
  const [draft, setDraft] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const handleSend = useCallback(() => {
    const trimmed = draft.trim();
    if (!trimmed) return;
    onSend(trimmed);
    setDraft("");
    if (textareaRef.current) textareaRef.current.style.height = "auto";
  }, [draft, onSend]);

  const handleKeyDown = useCallback((e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  }, [handleSend]);

  const handleInput = useCallback((e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setDraft(e.target.value);
    e.target.style.height = "auto";
    e.target.style.height = `${Math.min(e.target.scrollHeight, 120)}px`;
  }, []);

  return (
    <div className={styles.root}>
      <div className={styles.header}>
        <div className={styles.headerIcon}>
          <Bot size={14} />
        </div>
        <div>
          <div className={styles.headerTitle}>AI Assistant</div>
        </div>
        <button className={styles.closeHint}>×</button>
      </div>

      <div className={styles.messages}>
        {messages.map((msg) => (
          <MessageBubble key={msg.id} message={msg} />
        ))}
        {isTyping && (
          <div className={`${styles.bubble} ${styles.aiBubble}`}>
            <div className={styles.aiAvatar}><Bot size={12} /></div>
            <div className={`${styles.bubbleContent} ${styles.aiContent}`}>
              <span className={styles.typingDots}>
                <span /><span /><span />
              </span>
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      <div className={styles.inputArea}>
        <textarea
          ref={textareaRef}
          className={styles.textarea}
          value={draft}
          onChange={handleInput}
          onKeyDown={handleKeyDown}
          placeholder="Ask the AI..."
          rows={1}
        />
        <button
          className={styles.sendBtn}
          onClick={handleSend}
          disabled={!draft.trim()}
          aria-label="Send"
        >
          <Send size={14} />
        </button>
      </div>
    </div>
  );
}
