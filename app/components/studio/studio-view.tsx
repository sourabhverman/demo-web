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
      {/* Workflow Sidebar — 25% */}
      <div className={styles.sidebarPanel}>
        <StagesSidebar
          activeIndex={activeStageIndex}
          completedIds={completedStages}
          onSelect={goToStage}
        />
      </div>

      {/* Form Panel — 35% */}
      <div className={styles.formPanel}>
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

      {/* AI Chat Panel — 40% */}
      <div className={styles.chatPanel}>
        <StudioAiChat
          messages={messages}
          isTyping={isTyping}
          onSend={sendMessage}
        />
      </div>
    </div>
  );
}
