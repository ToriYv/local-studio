export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
  stage?: string;
  data?: any; //
}

export interface GenerateRequest {
  prompt: string;
  stream?: boolean;
}

export interface GenerateResponse {
  success: boolean;
  data: any;
  error?: string;
}

export interface ComponentSpec {
  name: string;
  props: Record<string, any>;
  variants: Record<string, string[]>;
  slots: string[];
  tailwind_classes: any;
  example_usage: string;
}

