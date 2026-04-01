import { Check, Play, Circle } from "lucide-react";
import { STUDIO_STAGES } from "~/data/studio-config";
import styles from "./stages-sidebar.module.css";

type StepStatus = "completed" | "running" | "pending";

function getStatus(index: number, activeIndex: number, completedIds: string[]): StepStatus {
  const stage = STUDIO_STAGES[index];
  if (completedIds.includes(stage.id) && index !== activeIndex) return "completed";
  if (index === activeIndex) return "running";
  return "pending";
}

function isClickable(status: StepStatus): boolean {
  return status === "completed" || status === "running";
}

interface WorkflowStepProps {
  label: string;
  status: StepStatus;
  isLast: boolean;
  onClick: () => void;
}

function WorkflowStep({ label, status, isLast, onClick }: WorkflowStepProps) {
  const clickable = isClickable(status);

  const statusLabel =
    status === "completed" ? "Completed" : status === "running" ? "Running" : "Pending";

  return (
    <div
      className={`${styles.step} ${styles[status]} ${clickable ? styles.clickable : ""}`}
      onClick={clickable ? onClick : undefined}
      role={clickable ? "button" : undefined}
      tabIndex={clickable ? 0 : undefined}
      onKeyDown={clickable ? (e) => e.key === "Enter" && onClick() : undefined}
    >
      <div className={styles.stepLeft}>
        <div className={styles.iconWrap}>
          {status === "completed" && <Check size={12} strokeWidth={3} />}
          {status === "running" && <Play size={10} strokeWidth={0} fill="currentColor" />}
          {status === "pending" && <Circle size={8} strokeWidth={0} fill="currentColor" />}
        </div>
        {!isLast && <div className={styles.connector} />}
      </div>
      <div className={styles.stepContent}>
        <span className={styles.stepTitle}>{label}</span>
        <span className={styles.stepStatus}>{statusLabel}</span>
      </div>
    </div>
  );
}

interface StagesSidebarProps {
  activeIndex: number;
  completedIds: string[];
  onSelect: (index: number) => void;
}

export function StagesSidebar({ activeIndex, completedIds, onSelect }: StagesSidebarProps) {
  return (
    <aside className={styles.sidebar}>
      <div className={styles.header}>
        <span className={styles.headerIcon}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="8" y1="6" x2="21" y2="6" />
            <line x1="8" y1="12" x2="21" y2="12" />
            <line x1="8" y1="18" x2="21" y2="18" />
            <line x1="3" y1="6" x2="3.01" y2="6" />
            <line x1="3" y1="12" x2="3.01" y2="12" />
            <line x1="3" y1="18" x2="3.01" y2="18" />
          </svg>
        </span>
        Workflow
      </div>
      <nav className={styles.stepList}>
        {STUDIO_STAGES.map((stage, i) => (
          <WorkflowStep
            key={stage.id}
            label={stage.label}
            status={getStatus(i, activeIndex, completedIds)}
            isLast={i === STUDIO_STAGES.length - 1}
            onClick={() => onSelect(i)}
          />
        ))}
      </nav>
    </aside>
  );
}
