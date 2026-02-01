declare module 'fatihai-chatbot' {
  interface ChatbotOptions {
    position?: 'bottom-right' | 'bottom-left';
    primaryColor?: string;
    title?: string;
    placeholder?: string;
    welcomeMessage?: string;
    calendlyUrl?: string;
    baseUrl?: string;
  }

  interface ChatMessage {
    role: 'user' | 'assistant';
    content: string;
  }

  interface ChatResponse {
    response: string;
    usage?: {
      prompt_tokens: number;
      completion_tokens: number;
    };
  }

  class FatihAIChatbot {
    constructor(apiKey: string, options?: ChatbotOptions);

    sendMessage(message: string): Promise<ChatResponse>;
    render(): FatihAIChatbot;
    open(): void;
    close(): void;
    toggle(): void;
    clearHistory(): void;

    readonly messages: ChatMessage[];
    readonly isOpen: boolean;
  }

  export = FatihAIChatbot;
}
