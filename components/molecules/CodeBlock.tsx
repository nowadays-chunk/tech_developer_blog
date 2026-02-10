'use client';

import { useState } from 'react';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { Check, Copy } from 'lucide-react';
import { copyToClipboard } from '@/lib/utils';
import Button from '@/components/atoms/Button';

export interface CodeBlockProps {
    code: string;
    language: string;
    filename?: string;
    showLineNumbers?: boolean;
    highlightLines?: number[];
}

export default function CodeBlock({
    code,
    language,
    filename,
    showLineNumbers = false,
    highlightLines = [],
}: CodeBlockProps) {
    const [copied, setCopied] = useState(false);

    const handleCopy = async () => {
        const success = await copyToClipboard(code);
        if (success) {
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        }
    };

    return (
        <div className="relative rounded-lg border border-zinc-800 bg-[#1e1e1e] overflow-hidden my-6">
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-2 border-b border-zinc-800 bg-zinc-900/50">
                <div className="flex items-center gap-3">
                    {filename && (
                        <span className="text-sm text-zinc-400 font-mono">{filename}</span>
                    )}
                    <span className="text-xs text-zinc-500 uppercase font-medium">
                        {language}
                    </span>
                </div>
                <Button
                    variant="ghost"
                    size="sm"
                    onClick={handleCopy}
                    className="h-8 w-8 p-0"
                    aria-label={copied ? 'Copied!' : 'Copy code'}
                >
                    {copied ? (
                        <Check className="h-4 w-4 text-green-400" />
                    ) : (
                        <Copy className="h-4 w-4" />
                    )}
                </Button>
            </div>

            {/* Code */}
            <div className="overflow-x-auto">
                <SyntaxHighlighter
                    language={language}
                    style={vscDarkPlus}
                    showLineNumbers={showLineNumbers}
                    wrapLines={highlightLines.length > 0}
                    lineProps={(lineNumber) => {
                        const isHighlighted = highlightLines.includes(lineNumber);
                        return {
                            style: {
                                backgroundColor: isHighlighted ? 'rgba(59, 130, 246, 0.1)' : 'transparent',
                                borderLeft: isHighlighted ? '3px solid #3b82f6' : 'none',
                                paddingLeft: isHighlighted ? '0.75rem' : '1rem',
                                display: 'block',
                            },
                        };
                    }}
                    customStyle={{
                        margin: 0,
                        padding: '1rem',
                        background: 'transparent',
                        fontSize: '0.875rem',
                        lineHeight: '1.7',
                    }}
                    codeTagProps={{
                        style: {
                            fontFamily: '"JetBrains Mono", "Fira Code", Consolas, Monaco, monospace',
                        },
                    }}
                >
                    {code}
                </SyntaxHighlighter>
            </div>
        </div>
    );
}
