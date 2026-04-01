import { useState } from "react";
import { Lightbulb, Loader, Sparkles, Zap, Target, Layers } from "lucide-react";
import type { IdeaEntry } from "~/hooks/use-pwb-state";
import styles from "./ideas-view.module.css";

interface IdeasViewProps {
  ideas: IdeaEntry[];
  onGenerate: (prompt: string) => void;
  isGenerating: boolean;
}

const CATEGORIES = [
  { label: "Product", icon: <Layers size={10} /> },
  { label: "Growth", icon: <Zap size={10} /> },
  { label: "UX", icon: <Sparkles size={10} /> },
  { label: "Strategy", icon: <Target size={10} /> },
];

function formatDate(date: Date) {
  return date.toLocaleString([], { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" });
}

export function IdeasView({ ideas, onGenerate, isGenerating }: IdeasViewProps) {
  const [prompt, setPrompt] = useState("");
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  function handleGenerate() {
    const trimmed = prompt.trim();
    if (!trimmed || isGenerating) return;
    onGenerate(trimmed);
    setPrompt("");
  }

  return (
    <div className={styles.root}>
      <div className={styles.header}>
        <div className={styles.headerRow}>
          <div className={styles.headerIcon}>
            <Lightbulb size={18} />
          </div>
          <h2 className={styles.headerTitle}>Ideas</h2>
        </div>
        <p className={styles.headerSub}>Generate structured AI suggestions for any challenge</p>
      </div>

      <div className={styles.inputCard}>
        <div className={styles.inputCardLabel}>
          <Sparkles size={13} />
          Describe your challenge or goal
        </div>
        <textarea
          className={styles.textarea}
          placeholder="e.g. How can we improve user retention for a B2B SaaS product with a 30-day free trial?"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          rows={4}
        />
        <div className={styles.inputCardFooter}>
          <div className={styles.tagRow}>
            {CATEGORIES.map((cat) => (
              <button
                key={cat.label}
                className={`${styles.tag} ${activeCategory === cat.label ? styles.active : ""}`}
                onClick={() => setActiveCategory((prev) => (prev === cat.label ? null : cat.label))}
              >
                {cat.icon}
                {cat.label}
              </button>
            ))}
          </div>
          <button className={styles.generateBtn} onClick={handleGenerate} disabled={!prompt.trim() || isGenerating}>
            {isGenerating ? (
              <><Loader size={14} className={styles.spinning} /> Generating...</>
            ) : (
              <><Sparkles size={14} /> Generate Ideas</>
            )}
          </button>
        </div>
      </div>

      <div className={styles.ideaCards}>
        {ideas.length === 0 ? (
          <div className={styles.emptyState}>
            <div className={styles.emptyIcon}>
              <Lightbulb size={28} />
            </div>
            <div className={styles.emptyTitle}>No ideas yet</div>
            <p className={styles.emptyText}>
              Describe a challenge above and click "Generate Ideas" to get structured AI-powered suggestions.
            </p>
          </div>
        ) : (
          ideas.map((idea) => (
            <div key={idea.id} className={styles.ideaCard}>
              <div className={styles.ideaCardHeader}>
                <div>
                  <div className={styles.ideaCardPromptLabel}>Prompt</div>
                  <div className={styles.ideaCardPrompt}>{idea.prompt}</div>
                </div>
                <div className={styles.ideaCardMeta}>{formatDate(idea.createdAt)}</div>
              </div>
              <div className={styles.suggestionList}>
                {idea.suggestions.map((s, i) => (
                  <div key={i} className={styles.suggestionItem}>
                    <div className={styles.suggestionNum}>{i + 1}</div>
                    <div className={styles.suggestionText}>{s}</div>
                  </div>
                ))}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
