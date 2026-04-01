import { useState, useCallback } from "react";
import { STUDIO_STAGES } from "~/data/studio-config";

export type FormData = Record<string, string>;

export interface StudioChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

const AI_RESPONSES: ((formData: FormData, prompt: string) => string)[] = [
  (formData, prompt) => {
    const product = formData["product-name"] || "your product";
    return `Based on the configuration for **${product}**, here's my analysis:\n\n${prompt ? `You asked: "${prompt}"\n\n` : ""}The data you've entered suggests a strong foundation. I'd recommend focusing on the target audience definition and ensuring your MVP scope aligns with your timeline constraints. Consider validating the core value proposition with 5–10 potential users before committing to the full feature set.`;
  },
  (_formData, prompt) =>
    `Great question${prompt ? ` about "${prompt}"` : ""}. Based on the form data you've provided, I can see a few areas worth exploring:\n\n• **Market fit**: The audience size and competitor landscape suggest a competitive but accessible market.\n• **Technical risk**: Your stack choices are solid — consider adding observability tooling early.\n• **Timeline**: The milestones look ambitious; I'd recommend adding a 20% buffer for integration work.`,
  (_formData, prompt) =>
    `Here's a structured recommendation${prompt ? ` for your question on "${prompt}"` : ""} based on your configuration:\n\n**Immediate actions:**\n1. Validate your target audience assumption with primary research\n2. Define a clear go-to-market motion before engineering kickoff\n3. Set up a feedback loop mechanism in your MVP\n\n**Longer-term:**\n- Plan for technical debt sprints every quarter\n- Document key architecture decisions early`,
];

const WELCOME_MESSAGE: StudioChatMessage = {
  id: "welcome",
  role: "assistant",
  content: "Hello! I can help you fill out each stage and answer questions about the form fields. I also use your configuration data to provide contextual AI analysis. Ask me anything!",
  timestamp: new Date(),
};

export function useStudioState() {
  const [activeStageIndex, setActiveStageIndex] = useState(0);
  const [formData, setFormData] = useState<FormData>({});
  const [expandedSections, setExpandedSections] = useState<Set<string>>(() => {
    const init = new Set<string>();
    STUDIO_STAGES[0].sections.forEach((s) => init.add(s.id));
    return init;
  });
  const [messages, setMessages] = useState<StudioChatMessage[]>([WELCOME_MESSAGE]);
  const [isTyping, setIsTyping] = useState(false);

  const updateField = useCallback((fieldId: string, value: string) => {
    setFormData((prev) => ({ ...prev, [fieldId]: value }));
  }, []);

  const goToStage = useCallback((index: number) => {
    setActiveStageIndex(index);
    const stage = STUDIO_STAGES[index];
    setExpandedSections(new Set(stage.sections.map((s) => s.id)));
  }, []);

  const goNext = useCallback(() => {
    setActiveStageIndex((prev) => Math.min(prev + 1, STUDIO_STAGES.length - 1));
    setActiveStageIndex((prev) => {
      const next = Math.min(prev + 1, STUDIO_STAGES.length - 1);
      const stage = STUDIO_STAGES[next];
      setExpandedSections(new Set(stage.sections.map((s) => s.id)));
      return next;
    });
  }, []);

  const goBack = useCallback(() => {
    setActiveStageIndex((prev) => {
      const next = Math.max(prev - 1, 0);
      const stage = STUDIO_STAGES[next];
      setExpandedSections(new Set(stage.sections.map((s) => s.id)));
      return next;
    });
  }, []);

  const toggleSection = useCallback((sectionId: string) => {
    setExpandedSections((prev) => {
      const next = new Set(prev);
      if (next.has(sectionId)) {
        next.delete(sectionId);
      } else {
        next.add(sectionId);
      }
      return next;
    });
  }, []);

  const sendMessage = useCallback((content: string) => {
    const userMsg: StudioChatMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      content,
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, userMsg]);
    setIsTyping(true);

    setTimeout(() => {
      const respFn = AI_RESPONSES[Math.floor(Math.random() * AI_RESPONSES.length)];
      const assistantMsg: StudioChatMessage = {
        id: `ai-${Date.now()}`,
        role: "assistant",
        content: respFn(formData, content),
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, assistantMsg]);
      setIsTyping(false);
    }, 1000 + Math.random() * 800);
  }, [formData]);

  const completedStages = STUDIO_STAGES.filter((stage) =>
    stage.sections.some((section) =>
      section.fields.some((field) => field.required && formData[field.id]?.trim())
    )
  ).map((s) => s.id);

  return {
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
  };
}
