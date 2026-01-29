// src/app/chat/page.tsx
import { ChatWindow } from '@/features/chat';

export default function ChatPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-white mb-4">AI 레시피 챗봇 🤖</h1>
        <p className="text-gray-400">
          냉장고에 있는 재료로 무엇을 만들 수 있는지 물어보세요!
        </p>
      </div>
      <ChatWindow />
    </div>
  );
}
