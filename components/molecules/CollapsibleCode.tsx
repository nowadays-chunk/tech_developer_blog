'use client';

import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import CodeBlock from './CodeBlock';
import Button from '@/components/atoms/Button';

export interface CollapsibleCodeProps {
    code: string;
    language: string;
    filename?: string;
    previewLines?: number;
    showLineNumbers?: boolean;
}

export default function CollapsibleCode({
    code,
    language,
    filename,
    previewLines = 10,
    showLineNumbers = false,
}: CollapsibleCodeProps) {
    const [isExpanded, setIsExpanded] = useState(false);

    const lines = code.split('\n');
    const shouldCollapse = lines.length > previewLines;
    const displayCode = !shouldCollapse || isExpanded
        ? code
        : lines.slice(0, previewLines).join('\n');

    return (
        <div className="relative">
            <CodeBlock
                code={displayCode}
                language={language}
                filename={filename}
                showLineNumbers={showLineNumbers}
            />

            {shouldCollapse && !isExpanded && (
                <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-zinc-900 to-transparent pointer-events-none" />
            )}

            {shouldCollapse && (
                <div className="flex justify-center -mt-3">
                    <Button
                        variant="secondary"
                        size="sm"
                        onClick={() => setIsExpanded(!isExpanded)}
                        className="shadow-lg"
                    >
                        {isExpanded ? (
                            <>
                                <ChevronUp className="h-4 w-4" />
                                Show less
                            </>
                        ) : (
                            <>
                                <ChevronDown className="h-4 w-4" />
                                Show {lines.length - previewLines} more lines
                            </>
                        )}
                    </Button>
                </div>
            )}
        </div>
    );
}
