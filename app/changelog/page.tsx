import { changelog } from '@/data/changelog';
import ChangelogEntryComponent from '@/components/molecules/ChangelogEntry';
import { GitBranch } from 'lucide-react';

export const metadata = {
    title: 'Changelog - DevBlog',
    description: 'All updates, features, and improvements to the DevBlog platform.',
};

export default function ChangelogPage() {
    return (
        <div className="min-h-screen">
            {/* Header */}
            <section className="border-b border-zinc-800 bg-gradient-to-b from-zinc-900 to-transparent">
                <div className="container mx-auto px-4 py-16">
                    <div className="max-w-3xl">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-600/10 border border-blue-600/20 text-blue-400 text-sm font-medium mb-6">
                            <GitBranch className="h-4 w-4" />
                            Version History
                        </div>
                        <h1 className="text-4xl md:text-5xl font-bold mb-4">Changelog</h1>
                        <p className="text-xl text-zinc-400">
                            Track all updates, new features, improvements, and bug fixes to the platform.
                        </p>
                    </div>
                </div>
            </section>

            {/* Changelog Entries */}
            <section className="py-12">
                <div className="container mx-auto px-4">
                    <div className="max-w-3xl">
                        {changelog.map((entry) => (
                            <ChangelogEntryComponent key={entry.version} entry={entry} />
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
