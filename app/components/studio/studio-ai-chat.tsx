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
          <Bot size={13} />
        </div>
      )}
      <div className={`${styles.bubbleContent} ${isUser ? styles.userContent : styles.aiContent}`}>
        {message.content.split("\n").map((line, i, arr) => (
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
            {i < arr.length - 1 && <br />}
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

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        handleSend();
      }
    },
    [handleSend]
  );

  const handleInput = useCallback((e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setDraft(e.target.value);
    e.target.style.height = "auto";
    e.target.style.height = `${Math.min(e.target.scrollHeight, 120)}px`;
  }, []);

  return (
    <div className={styles.root}>
      {/* Header */}
      <div className={styles.header}>
        <div className={styles.headerIcon}>
          <Bot size={15} />
        </div>
        <div className={styles.headerMeta}>
          <div className={styles.headerTitle}>AI Assistant</div>
          <div className={styles.headerSub}>Ask anything about this step</div>
        </div>
        <div className={styles.statusDot} title="Online" />
      </div>

      {/* Messages */}
      <div className={styles.messages}>
        {messages.map((msg) => (
          <MessageBubble key={msg.id} message={msg} />
        ))}
        {isTyping && (
          <div className={`${styles.bubble} ${styles.aiBubble}`}>
            <div className={styles.aiAvatar}>
              <Bot size={13} />
            </div>
            <div className={`${styles.bubbleContent} ${styles.aiContent}`}>
              <span className={styles.typingDots}>
                <span />
                <span />
                <span />
              </span>
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div className={styles.inputArea}>
        <div className={styles.inputWrap}>
          <textarea
            ref={textareaRef}
            className={styles.textarea}
            value={draft}
            onChange={handleInput}
            onKeyDown={handleKeyDown}
            placeholder="Ask the AI assistant… (Enter to send)"
            rows={1}
          />
          <button
            className={styles.sendBtn}
            onClick={handleSend}
            disabled={!draft.trim()}
            aria-label="Send message"
          >
            <Send size={13} />
          </button>
        </div>
      </div>
    </div>
  );
}
