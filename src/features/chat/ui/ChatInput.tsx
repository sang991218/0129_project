'use client';

import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

interface ChatInputProps {
  onSend: (message: string) => void;
  disabled?: boolean;
}

export function ChatInput({ onSend, disabled }: ChatInputProps) {
  const [input, setInput] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim() && !disabled) {
      onSend(input.trim());
      setInput('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-3">
      <Input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="메시지를 입력하세요..."
        disabled={disabled}
        className="flex-1 bg-[#1A1A1A] border-white/10 text-white placeholder:text-neutral-500 focus:border-[#A855F7]"
      />
      <Button
        type="submit"
        disabled={!input.trim() || disabled}
        className="bg-[#A855F7] hover:bg-[#9333EA] text-white"
      >
        {disabled ? '...' : '전송'}
      </Button>
    </form>
  );
}
