import { Nav } from "~/components/nav/nav";
import { DiscoveryView } from "~/components/discovery/discovery-view";
import { IdeasView } from "~/components/ideas/ideas-view";
import { StudioView } from "~/components/studio/studio-view";
import { usePwbState } from "~/hooks/use-pwb-state";
import styles from "./home.module.css";

export default function Home() {
  const {
    activeView,
    setActiveView,
    chatMessages,
    sendMessage,
    isTyping,
    ideas,
    generateIdeas,
    isGeneratingIdeas,
    studioState,
    runStudio,
    updateStudioState,
    isRunningStudio,
  } = usePwbState();

  return (
    <div className={styles.layout}>
      <Nav
        activeView={activeView}
        onViewChange={setActiveView}
        onBrandClick={() => setActiveView("discovery")}
      />

      <main className={styles.main}>
        <div className={styles.view}>
          {activeView === "discovery" && (
            <DiscoveryView messages={chatMessages} onSend={sendMessage} isTyping={isTyping} />
          )}
          {activeView === "ideas" && (
            <IdeasView ideas={ideas} onGenerate={generateIdeas} isGenerating={isGeneratingIdeas} />
          )}
          {activeView === "studio" && (
            <StudioView
              state={studioState}
              onUpdate={updateStudioState}
              onRun={runStudio}
              isRunning={isRunningStudio}
            />
          )}
        </div>
      </main>
    </div>
  );
}
