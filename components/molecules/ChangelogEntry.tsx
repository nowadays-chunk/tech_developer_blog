import { ChangelogEntry } from '@/types';
import { formatDate } from '@/lib/utils';
import Badge from '@/components/atoms/Badge';
import { GitBranch, GitCommit, AlertTriangle, Zap } from 'lucide-react';

export interface ChangelogEntryComponentProps {
    entry: ChangelogEntry;
}

const typeConfig = {
    feature: {
        icon: Zap,
        variant: 'success' as const,
        label: 'Feature',
    },
    improvement: {
        icon: GitCommit,
        variant: 'primary' as const,
        label: 'Improvement',
    },
    bugfix: {
        icon: GitBranch,
        variant: 'warning' as const,
        label: 'Bug Fix',
    },
    breaking: {
        icon: AlertTriangle,
        variant: 'error' as const,
        label: 'Breaking Change',
    },
};

export default function ChangelogEntryComponent({ entry }: ChangelogEntryComponentProps) {
    const config = typeConfig[entry.type];
    const Icon = config.icon;

    return (
        <div className="border-l-4 border-blue-600 pl-6 pb-8 relative">
            {/* Version Badge */}
            <div className="absolute -left-3 top-0 h-6 w-6 rounded-full bg-blue-600 border-4 border-zinc-900 flex items-center justify-center">
                <Icon className="h-3 w-3 text-white" />
            </div>

            {/* Header */}
            <div className="flex items-start justify-between mb-3">
                <div>
                    <h3 className="text-xl font-semibold text-zinc-100 mb-1">
                        Version {entry.version}
                    </h3>
                    <p className="text-sm text-zinc-500">{formatDate(entry.date)}</p>
                </div>
                <Badge variant={config.variant} size="md">
                    {config.label}
                </Badge>
            </div>

            {/* Changes */}
            <ul className="space-y-3">
                {entry.changes.map((change, index) => (
                    <li key={index} className="flex gap-3">
                        <span className="text-blue-400 mt-1">•</span>
                        <div className="flex-1">
                            <p className="text-zinc-300 font-medium">{change.title}</p>
                            <p className="text-sm text-zinc-500 mt-1">{change.description}</p>
                            {change.prNumber && (
                                <a
                                    href={`#pr-${change.prNumber}`}
                                    className="text-xs text-blue-400 hover:text-blue-300 mt-1 inline-block"
                                >
                                    #{change.prNumber}
                                </a>
                            )}
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    );
}
