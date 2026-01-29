// src/features/recipe-detail/ui/IngredientsList.tsx
'use client';

import { GlassCard } from '@/shared/ui/glass-card';
import { useState } from 'react';
import { cn } from '@/lib/utils';

interface IngredientsListProps {
  ingredients: string[];
}

export function IngredientsList({ ingredients }: IngredientsListProps) {
  const [checkedItems, setCheckedItems] = useState<Set<number>>(new Set());

  const toggleCheck = (index: number) => {
    const newChecked = new Set(checkedItems);
    if (newChecked.has(index)) {
      newChecked.delete(index);
    } else {
      newChecked.add(index);
    }
    setCheckedItems(newChecked);
  };

  return (
    <GlassCard>
      <h2 className="text-2xl font-bold text-white mb-4">재료</h2>
      <ul className="space-y-3">
        {ingredients.map((ingredient, index) => (
          <li key={index}>
            <button
              onClick={() => toggleCheck(index)}
              className="flex items-start gap-3 w-full text-left group"
            >
              <div
                className={cn(
                  'w-5 h-5 rounded border-2 flex-shrink-0 mt-0.5 transition-all',
                  checkedItems.has(index)
                    ? 'bg-purple-600 border-purple-600'
                    : 'border-gray-600 group-hover:border-purple-400'
                )}
              >
                {checkedItems.has(index) && (
                  <svg
                    className="w-full h-full text-white"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={3}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                )}
              </div>
              <span
                className={cn(
                  'text-gray-300 group-hover:text-white transition-colors',
                  checkedItems.has(index) && 'line-through opacity-60'
                )}
              >
                {ingredient}
              </span>
            </button>
          </li>
        ))}
      </ul>
      <p className="text-xs text-gray-500 mt-4">
        💡 재료를 클릭하여 준비 완료를 표시할 수 있습니다
      </p>
    </GlassCard>
  );
}
