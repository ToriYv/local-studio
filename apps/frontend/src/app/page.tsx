// src/app/page.tsx
import { ChatInterface } from "@/components/ai/ChatInterface"; // ← Правильный путь

export default function HomePage() {
  return (
    <div className="min-h-screen bg-neutral-50">
      <main className="container mx-auto py-8 px-4">
        <h1 className="text-3xl font-bold text-neutral-900 mb-6">
          Local AI Studio
        </h1>
        <div className="bg-white rounded-xl shadow-sm border border-neutral-200 overflow-hidden">
          <ChatInterface />
        </div>
      </main>
    </div>
  );
}