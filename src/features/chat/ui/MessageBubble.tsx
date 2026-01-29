import { format } from 'date-fns';

interface MessageBubbleProps {
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export function MessageBubble({ role, content, timestamp }: MessageBubbleProps) {
  const isUser = role === 'user';

  return (
    <div className={`flex gap-4 ${isUser ? 'flex-row-reverse' : ''}`}>
      {/* 아바타 */}
      <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center text-white font-semibold ${
        isUser ? 'bg-[#A855F7]' : 'bg-white/10'
      }`}>
        {isUser ? '나' : 'AI'}
      </div>

      {/* 메시지 버블 */}
      <div className={`flex-1 flex flex-col ${isUser ? 'items-end' : 'items-start'}`}>
        <div className={`rounded-2xl p-4 mb-2 max-w-[80%] ${
          isUser
            ? 'bg-[#A855F7] text-white rounded-tr-none'
            : 'bg-white/[0.03] backdrop-blur-xl border border-white/10 text-white rounded-tl-none'
        }`}>
          <p className="whitespace-pre-wrap">{content}</p>
        </div>
        <p className="text-xs text-neutral-400">
          {format(timestamp, 'HH:mm')}
        </p>
      </div>
    </div>
  );
}
