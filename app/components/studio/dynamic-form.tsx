import { ChevronDown, ChevronRight } from "lucide-react";
import type { StudioStage, FormField } from "~/data/studio-config";
import type { FormData } from "~/hooks/use-studio-state";
import styles from "./dynamic-form.module.css";

interface DynamicFormProps {
  stage: StudioStage;
  formData: FormData;
  expandedSections: Set<string>;
  onFieldChange: (fieldId: string, value: string) => void;
  onToggleSection: (sectionId: string) => void;
  onNext: () => void;
  onBack: () => void;
  activeIndex: number;
  totalStages: number;
}

function FormFieldInput({ field, value, onChange }: {
  field: FormField;
  value: string;
  onChange: (value: string) => void;
}) {
  if (field.type === "textarea") {
    return (
      <textarea
        className={styles.textarea}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={field.placeholder}
        rows={3}
      />
    );
  }
  if (field.type === "select" && field.options) {
    return (
      <select
        className={styles.select}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        <option value="">Select...</option>
        {field.options.map((opt) => (
          <option key={opt.value} value={opt.value}>{opt.label}</option>
        ))}
      </select>
    );
  }
  return (
    <input
      type={field.type}
      className={styles.input}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={field.placeholder}
    />
  );
}

export function DynamicForm({
  stage,
  formData,
  expandedSections,
  onFieldChange,
  onToggleSection,
  onNext,
  onBack,
  activeIndex,
  totalStages,
}: DynamicFormProps) {
  return (
    <div className={styles.root}>
      <div className={styles.formHeader}>
        <div className={styles.stageIndicator}>
          Stage {activeIndex + 1} of {totalStages}
        </div>
        <h2 className={styles.stageTitle}>
          <span className={styles.stageBadge}>{stage.icon}</span>
          {stage.label}
        </h2>
      </div>

      <div className={styles.sections}>
        {stage.sections.map((section) => {
          const isExpanded = expandedSections.has(section.id);
          return (
            <div key={section.id} className={styles.section}>
              <button
                className={styles.sectionToggle}
                onClick={() => onToggleSection(section.id)}
              >
                <span className={styles.sectionTitle}>{section.title}</span>
                {isExpanded ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
              </button>

              {isExpanded && (
                <div className={styles.sectionBody}>
                  {section.fields.map((field) => (
                    <div key={field.id} className={styles.fieldGroup}>
                      <label className={styles.label}>
                        {field.label}
                        {field.required && <span className={styles.required}>*</span>}
                      </label>
                      <FormFieldInput
                        field={field}
                        value={formData[field.id] ?? ""}
                        onChange={(val) => onFieldChange(field.id, val)}
                      />
                      {field.helperText && (
                        <p className={styles.helperText}>{field.helperText}</p>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className={styles.footer}>
        <button
          className={styles.btnSecondary}
          onClick={onBack}
          disabled={activeIndex === 0}
        >
          Back
        </button>
        <button
          className={styles.btnPrimary}
          onClick={onNext}
          disabled={activeIndex === totalStages - 1}
        >
          Next
        </button>
      </div>
    </div>
  );
}
