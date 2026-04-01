import { Cpu, Play, Loader, FileCode, SlidersHorizontal, Terminal } from "lucide-react";
import type { StudioState } from "~/hooks/use-pwb-state";
import styles from "./studio-view.module.css";

interface StudioViewProps {
  state: StudioState;
  onUpdate: (updates: Partial<StudioState>) => void;
  onRun: () => void;
  isRunning: boolean;
}

const LOADING_WIDTHS = ["90%", "70%", "85%", "55%", "75%"];

export function StudioView({ state, onUpdate, onRun, isRunning }: StudioViewProps) {
  return (
    <div className={styles.root}>
      <div className={styles.header}>
        <div className={styles.headerLeft}>
          <div className={styles.headerRow}>
            <div className={styles.headerIcon}>
              <Cpu size={18} />
            </div>
            <h2 className={styles.headerTitle}>AI Studio</h2>
          </div>
          <p className={styles.headerSub}>Craft, configure and run advanced AI workflows</p>
        </div>
        <button className={styles.runBtn} onClick={onRun} disabled={isRunning || !state.prompt.trim()}>
          {isRunning ? (
            <><Loader size={14} className={styles.spinning} /> Running...</>
          ) : (
            <><Play size={14} /> Run Prompt</>
          )}
        </button>
      </div>

      <div className={styles.workspace}>
        {/* Prompt Editor */}
        <div className={`${styles.pane} ${styles.paneEditor}`}>
          <div className={styles.paneHeader}>
            <div className={styles.paneTitle}>
              <FileCode size={12} />
              Prompt Editor
            </div>
            <div className={styles.paneBadge}>{state.prompt.split(" ").filter(Boolean).length} words</div>
          </div>
          <div className={styles.paneBody}>
            <textarea
              className={styles.promptTextarea}
              value={state.prompt}
              onChange={(e) => onUpdate({ prompt: e.target.value })}
              placeholder="Write your AI prompt here..."
              spellCheck={false}
            />
          </div>
        </div>

        {/* Config Panel */}
        <div className={styles.pane}>
          <div className={styles.paneHeader}>
            <div className={styles.paneTitle}>
              <SlidersHorizontal size={12} />
              Configuration
            </div>
          </div>
          <div className={styles.paneBody}>
            <div className={styles.configSection}>
              <div className={styles.configLabel}>Model</div>
              <select
                className={styles.select}
                value={state.model}
                onChange={(e) => onUpdate({ model: e.target.value })}
              >
                <option value="pwb-pro">PWB Pro</option>
                <option value="pwb-flash">PWB Flash</option>
                <option value="pwb-ultra">PWB Ultra</option>
              </select>
            </div>

            <div className={styles.configSection}>
              <div className={styles.configLabel}>
                Temperature
                <span className={styles.configValue}>{state.temperature.toFixed(1)}</span>
              </div>
              <input
                type="range"
                className={styles.range}
                min={0}
                max={1}
                step={0.1}
                value={state.temperature}
                onChange={(e) => onUpdate({ temperature: parseFloat(e.target.value) })}
              />
            </div>

            <div className={styles.configSection}>
              <div className={styles.configLabel}>
                Max Tokens
                <span className={styles.configValue}>{state.maxTokens.toLocaleString()}</span>
              </div>
              <input
                type="range"
                className={styles.range}
                min={256}
                max={4096}
                step={256}
                value={state.maxTokens}
                onChange={(e) => onUpdate({ maxTokens: parseInt(e.target.value) })}
              />
            </div>

            <div className={styles.configDivider} />

            <div className={styles.statRow}>
              <span className={styles.statLabel}>Est. Cost</span>
              <span className={styles.statVal}>$0.004</span>
            </div>
            <div className={styles.statRow}>
              <span className={styles.statLabel}>Latency (est.)</span>
              <span className={styles.statVal}>~1.8s</span>
            </div>
            <div className={styles.statRow}>
              <span className={styles.statLabel}>Context</span>
              <span className={styles.statVal}>8k</span>
            </div>
          </div>
        </div>

        {/* Output Panel */}
        <div className={styles.pane}>
          <div className={styles.paneHeader}>
            <div className={styles.paneTitle}>
              <Terminal size={12} />
              Output
            </div>
            {state.output && <div className={`${styles.paneBadge} ${styles.success}`}>Completed</div>}
          </div>
          <div className={styles.paneBody}>
            {isRunning ? (
              <div className={styles.loadingOutput}>
                {LOADING_WIDTHS.map((w, i) => (
                  <div key={i} className={styles.loadingBar} style={{ width: w, animationDelay: `${i * 0.15}s` }} />
                ))}
              </div>
            ) : state.output ? (
              <pre className={styles.outputCode}>{state.output}</pre>
            ) : (
              <div className={styles.outputEmpty}>
                <div className={styles.outputEmptyIcon}>
                  <Terminal size={18} />
                </div>
                <div className={styles.outputEmptyText}>Run a prompt to see output here</div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
