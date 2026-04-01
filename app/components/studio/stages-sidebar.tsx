import { Check } from "lucide-react";
import { STUDIO_STAGES } from "~/data/studio-config";
import styles from "./stages-sidebar.module.css";

interface StagesSidebarProps {
  activeIndex: number;
  completedIds: string[];
  onSelect: (index: number) => void;
}

export function StagesSidebar({ activeIndex, completedIds, onSelect }: StagesSidebarProps) {
  return (
    <aside className={styles.sidebar}>
      <div className={styles.header}>STAGES</div>
      <nav className={styles.list}>
        {STUDIO_STAGES.map((stage, i) => {
          const isActive = i === activeIndex;
          const isDone = completedIds.includes(stage.id);
          return (
            <button
              key={stage.id}
              className={`${styles.item} ${isActive ? styles.active : ""} ${isDone ? styles.done : ""}`}
              onClick={() => onSelect(i)}
            >
              <span className={styles.badge}>
                {isDone && !isActive ? <Check size={10} strokeWidth={3} /> : stage.icon}
              </span>
              <span className={styles.label}>{stage.label}</span>
            </button>
          );
        })}
      </nav>
    </aside>
  );
}
