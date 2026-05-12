export type AIProvider = "gemini" | "huggingface" | "ollama";

export interface ChatMessage {
  role: "user" | "assistant" | "system";
  content: string;
}

export interface AIServiceOptions {
  model: string;
  provider: AIProvider;
  stream?: boolean;
}

export const fetchAIResponse = async (messages: ChatMessage[], options: AIServiceOptions) => {
  // Primary bridge is our local Express API which hides keys
  const response = await fetch("/api/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      messages,
      model: options.model,
      provider: options.provider,
    }),
  });

  if (!response.ok) {
    throw new Error("Neural link failure");
  }

  return response;
};
