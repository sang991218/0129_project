// src/features/recipe-detail/ui/InstructionsSteps.tsx
import { GlassCard } from '@/shared/ui/glass-card';

interface InstructionsStepsProps {
  instructions: string;
}

export function InstructionsSteps({ instructions }: InstructionsStepsProps) {
  // Split instructions by newlines and filter empty lines
  const steps = instructions
    .split('\n')
    .map((s) => s.trim())
    .filter((s) => s.length > 0);

  return (
    <GlassCard>
      <h2 className="text-2xl font-bold text-white mb-6">조리 방법</h2>
      <div className="space-y-6">
        {steps.map((step, index) => (
          <div key={index} className="flex gap-4">
            {/* Step number */}
            <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-purple-600 to-pink-600 rounded-full flex items-center justify-center font-bold text-white">
              {index + 1}
            </div>

            {/* Step content */}
            <div className="flex-grow pt-1">
              <p className="text-gray-300 leading-relaxed">{step}</p>
            </div>
          </div>
        ))}
      </div>
    </GlassCard>
  );
}
