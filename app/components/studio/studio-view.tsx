import { useStudioState } from "~/hooks/use-studio-state";
import { STUDIO_STAGES } from "~/data/studio-config";
import { StagesSidebar } from "./stages-sidebar";
import { DynamicForm } from "./dynamic-form";
import { StudioAiChat } from "./studio-ai-chat";
import styles from "./studio-view.module.css";

export function StudioView() {
  const {
    activeStageIndex,
    formData,
    expandedSections,
    messages,
    isTyping,
    completedStages,
    updateField,
    goToStage,
    goNext,
    goBack,
    toggleSection,
    sendMessage,
  } = useStudioState();

  return (
    <div className={styles.root}>
      {/* Left Panel */}
      <div className={styles.leftPanel}>
        <StagesSidebar
          activeIndex={activeStageIndex}
          completedIds={completedStages}
          onSelect={goToStage}
        />
        <div className={styles.formArea}>
          <DynamicForm
            stage={STUDIO_STAGES[activeStageIndex]}
            formData={formData}
            expandedSections={expandedSections}
            onFieldChange={updateField}
            onToggleSection={toggleSection}
            onNext={goNext}
            onBack={goBack}
            activeIndex={activeStageIndex}
            totalStages={STUDIO_STAGES.length}
          />
        </div>
      </div>

      {/* Right Panel */}
      <div className={styles.rightPanel}>
        <StudioAiChat
          messages={messages}
          isTyping={isTyping}
          onSend={sendMessage}
        />
      </div>
    </div>
  );
}
