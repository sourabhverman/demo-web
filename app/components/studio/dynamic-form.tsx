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

function FormFieldInput({
  field,
  value,
  onChange,
}: {
  field: FormField;
  value: string;
  onChange: (value: string) => void;
}) {
  const id = `field-${field.id}`;

  if (field.type === "textarea") {
    return (
      <div className={styles.fieldFull}>
        <div className={styles.fieldGroup}>
          <label htmlFor={id} className={styles.label}>
            {field.label}
            {field.required && <span className={styles.required}>*</span>}
          </label>
          <textarea
            id={id}
            name={field.id}
            className={styles.textarea}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={field.placeholder}
            rows={3}
          />
          {field.helperText && <p className={styles.helperText}>{field.helperText}</p>}
        </div>
      </div>
    );
  }

  if (field.type === "select" && field.options) {
    return (
      <div className={styles.fieldGroup}>
        <label htmlFor={id} className={styles.label}>
          {field.label}
          {field.required && <span className={styles.required}>*</span>}
        </label>
        <select
          id={id}
          name={field.id}
          className={styles.select}
          value={value}
          onChange={(e) => onChange(e.target.value)}
        >
          <option value="">Select…</option>
          {field.options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        {field.helperText && <p className={styles.helperText}>{field.helperText}</p>}
      </div>
    );
  }

  return (
    <div className={styles.fieldGroup}>
      <label htmlFor={id} className={styles.label}>
        {field.label}
        {field.required && <span className={styles.required}>*</span>}
      </label>
      <input
        id={id}
        name={field.id}
        type={field.type}
        className={styles.input}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={field.placeholder}
      />
      {field.helperText && <p className={styles.helperText}>{field.helperText}</p>}
    </div>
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
      {/* Header */}
      <div className={styles.formHeader}>
        <div className={styles.stageIndicator}>Step {activeIndex + 1} of {totalStages}</div>
        <h2 className={styles.stageTitle}>
          <span className={styles.stageBadge}>{activeIndex + 1}</span>
          {stage.label}
        </h2>
      </div>

      {/* Scrollable sections */}
      <div className={styles.sections}>
        {stage.sections.map((section) => {
          const isExpanded = expandedSections.has(section.id);
          return (
            <div key={section.id} className={styles.section}>
              <button
                className={styles.sectionToggle}
                onClick={() => onToggleSection(section.id)}
                aria-expanded={isExpanded}
              >
                <span className={styles.sectionTitle}>{section.title}</span>
                {isExpanded ? <ChevronDown size={13} /> : <ChevronRight size={13} />}
              </button>

              {isExpanded && (
                <div className={styles.sectionBody}>
                  {section.fields.map((field) => (
                    <FormFieldInput
                      key={field.id}
                      field={field}
                      value={formData[field.id] ?? ""}
                      onChange={(val) => onFieldChange(field.id, val)}
                    />
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Footer */}
      <div className={styles.footer}>
        <span className={styles.footerProgress}>
          {activeIndex + 1} / {totalStages} steps
        </span>
        <div className={styles.footerBtns}>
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
            Next Step
          </button>
        </div>
      </div>
    </div>
  );
}
