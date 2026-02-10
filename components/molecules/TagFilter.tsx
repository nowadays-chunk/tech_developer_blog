'use client';

import Badge from '@/components/atoms/Badge';
import { cn } from '@/lib/utils';
import { X } from 'lucide-react';

export interface TagFilterProps {
    tags: { name: string; count: number }[];
    selectedTags: string[];
    onTagToggle: (tag: string) => void;
    onClearAll: () => void;
}

export default function TagFilter({
    tags,
    selectedTags,
    onTagToggle,
    onClearAll,
}: TagFilterProps) {
    return (
        <div className="space-y-3">
            <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold text-zinc-400 uppercase tracking-wide">
                    Filter by Tags
                </h3>
                {selectedTags.length > 0 && (
                    <button
                        onClick={onClearAll}
                        className="text-xs text-blue-400 hover:text-blue-300 transition-colors"
                    >
                        Clear all
                    </button>
                )}
            </div>

            <div className="flex flex-wrap gap-2">
                {tags.map((tag) => {
                    const isSelected = selectedTags.includes(tag.name);
                    return (
                        <button
                            key={tag.name}
                            onClick={() => onTagToggle(tag.name)}
                            className={cn(
                                'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200',
                                'border hover:scale-105',
                                isSelected
                                    ? 'bg-blue-600 text-white border-blue-600 shadow-lg shadow-blue-600/20'
                                    : 'bg-zinc-800/50 text-zinc-300 border-zinc-700 hover:border-zinc-600 hover:bg-zinc-800'
                            )}
                        >
                            {tag.name}
                            <span
                                className={cn(
                                    'text-xs px-1.5 py-0.5 rounded',
                                    isSelected ? 'bg-blue-700 text-blue-100' : 'bg-zinc-700 text-zinc-400'
                                )}
                            >
                                {tag.count}
                            </span>
                            {isSelected && <X className="h-3 w-3 ml-0.5" />}
                        </button>
                    );
                })}
            </div>

            {selectedTags.length > 0 && (
                <div className="pt-2 border-t border-zinc-800">
                    <p className="text-xs text-zinc-500">
                        {selectedTags.length} tag{selectedTags.length !== 1 ? 's' : ''} selected
                    </p>
                </div>
            )}
        </div>
    );
}
