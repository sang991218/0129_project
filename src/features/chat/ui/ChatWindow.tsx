'use client';

import { useEffect, useRef } from 'react';
import { useChatStore } from '../model/useChatStore';
import { MessageBubble } from './MessageBubble';
import { ChatInput } from './ChatInput';
import { useToast } from '@/hooks/use-toast';

export function ChatWindow() {
  const { messages, isLoading, addMessage, setLoading } = useChatStore();
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  // 자동 스크롤
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async (content: string) => {
    // 사용자 메시지 추가
    const userMessage = {
      id: Date.now().toString(),
      role: 'user' as const,
      content,
      timestamp: new Date(),
    };
    addMessage(userMessage);
    setLoading(true);

    try {
      // API 호출
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [...messages, userMessage].map(m => ({
            role: m.role,
            content: m.content,
          })),
        }),
      });

      if (!response.ok) throw new Error('API 호출 실패');

      const data = await response.json();

      // AI 응답 추가 (레시피 데이터 포함)
      addMessage({
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: data.message,
        timestamp: new Date(),
        recipe: data.recipe, // 파싱된 레시피 데이터
      });
    } catch (error) {
      toast({
        title: '오류',
        description: '응답을 가져오는데 실패했습니다.',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-screen bg-[#0A0A0A]">
      {/* 헤더 */}
      <div className="bg-white/[0.03] backdrop-blur-xl border-b border-white/10 px-6 py-4">
        <h1 className="text-xl font-semibold text-white">🍳 레시피 챗봇</h1>
        <p className="text-sm text-gray-400 mt-1">
          레시피를 물어보고 마음에 들면 저장하세요!
        </p>
      </div>

      {/* 메시지 영역 */}
      <div className="flex-1 overflow-y-auto px-6 py-8 space-y-6">
        {messages.map((message) => (
          <MessageBubble key={message.id} message={message} />
        ))}

        {isLoading && (
          <div className="flex gap-4">
            <div className="flex-shrink-0 w-10 h-10 bg-white/10 rounded-full flex items-center justify-center">
              <span className="text-white font-semibold">AI</span>
            </div>
            <div className="bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-2xl rounded-tl-none p-4">
              <div className="flex gap-1">
                <div className="w-2 h-2 bg-neutral-400 rounded-full animate-bounce" />
                <div className="w-2 h-2 bg-neutral-400 rounded-full animate-bounce delay-100" />
                <div className="w-2 h-2 bg-neutral-400 rounded-full animate-bounce delay-200" />
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* 입력창 */}
      <div className="px-6 py-4 bg-white/[0.03] backdrop-blur-xl border-t border-white/10">
        <ChatInput onSend={handleSend} disabled={isLoading} />
      </div>
    </div>
  );
}
