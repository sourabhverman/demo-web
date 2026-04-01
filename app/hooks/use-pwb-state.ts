import { useState, useCallback } from "react";

export type View = "discovery" | "ideas" | "studio";

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

export interface IdeaEntry {
  id: string;
  prompt: string;
  suggestions: string[];
  createdAt: Date;
}

const DISCOVERY_RESPONSES = [
  "That's a fascinating question! Based on current trends and data, I'd suggest exploring that angle further with user research and iterative prototyping.",
  "Great insight! Let me help you break that down — the key factors to consider are user intent, context, and the feedback loop you're building around the experience.",
  "Excellent point. From what I can analyze, the most effective approach here would be to validate the core hypothesis first, then scale from there.",
  "Interesting direction! I'd recommend a phased exploration: start with defining the problem space clearly, then map potential solutions before committing to a build.",
  "Good question. The data suggests that combining qualitative discovery with quantitative signals gives the most reliable signal-to-noise ratio for decision making.",
];

const IDEA_SUGGESTIONS: Record<string, string[]> = {
  default: [
    "Create a personalized onboarding flow that adapts to user behavior",
    "Implement a real-time collaboration feature with presence indicators",
    "Build an AI-powered search with semantic understanding",
    "Design a notification system with smart grouping and priority scoring",
    "Develop a dashboard with customizable widget layouts",
  ],
};

export function usePwbState() {
  const [activeView, setActiveView] = useState<View>("discovery");
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "assistant",
      content: "Welcome to PWB Discovery! I'm here to help you explore ideas, analyze problems, and uncover insights. What would you like to discover today?",
      timestamp: new Date(),
    },
  ]);
  const [ideas, setIdeas] = useState<IdeaEntry[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [isGeneratingIdeas, setIsGeneratingIdeas] = useState(false);

  const sendMessage = useCallback((content: string) => {
    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      content,
      timestamp: new Date(),
    };
    setChatMessages((prev) => [...prev, userMessage]);
    setIsTyping(true);

    setTimeout(() => {
      const response = DISCOVERY_RESPONSES[Math.floor(Math.random() * DISCOVERY_RESPONSES.length)];
      const assistantMessage: ChatMessage = {
        id: `assistant-${Date.now()}`,
        role: "assistant",
        content: response,
        timestamp: new Date(),
      };
      setChatMessages((prev) => [...prev, assistantMessage]);
      setIsTyping(false);
    }, 1200 + Math.random() * 800);
  }, []);

  const generateIdeas = useCallback((prompt: string) => {
    setIsGeneratingIdeas(true);
    setTimeout(() => {
      const newIdea: IdeaEntry = {
        id: `idea-${Date.now()}`,
        prompt,
        suggestions: IDEA_SUGGESTIONS.default,
        createdAt: new Date(),
      };
      setIdeas((prev) => [newIdea, ...prev]);
      setIsGeneratingIdeas(false);
    }, 1500);
  }, []);

  return {
    activeView,
    setActiveView,
    chatMessages,
    sendMessage,
    isTyping,
    ideas,
    generateIdeas,
    isGeneratingIdeas,
    };
}
