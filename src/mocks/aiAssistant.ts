export const assistantSuggestions = [
  "I have a persistent cough and mild fever.",
  "I’ve been getting recurring headaches.",
  "My child has a skin rash.",
];

export const assistantBenefits = [
  { title: "Use everyday language", description: "Describe what you’re feeling without needing to know medical terms." },
  { title: "Find the right care path", description: "Get a helpful specialty suggestion and the next practical step." },
  { title: "Compare trusted options", description: "Explore relevant doctors through verified patient experiences." },
];

export const initialAssistantMessage = {
  id: "welcome",
  role: "assistant",
  content: "Hi, I’m DocRev’s Health Assistant. Tell me what’s been bothering you and I’ll help you explore the right type of care.",
} as const;

export const mockAssistantReply = "Based on what you’ve shared, a General Physician is a sensible first step. They can assess your symptoms and guide you to the right specialist if needed. I’ve surfaced a few highly reviewed options below.";
