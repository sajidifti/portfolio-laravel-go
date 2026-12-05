import { Head, Link, router, usePage } from '@inertiajs/react';
import { ExternalLink, LogOut } from 'lucide-react';
import type { ReactNode } from 'react';

import { Toaster } from '@/components/ui/sonner';
import { cn } from '@/lib/utils';

const sections = [
    { href: '/admin/profile/edit', label: 'Profile & contact' },
    { href: '/admin/links', label: 'Social links' },
    { href: '/admin/experiences', label: 'Experience' },
    { href: '/admin/projects', label: 'Projects' },
    { href: '/admin/skill-groups', label: 'Skills' },
    { href: '/admin/degrees', label: 'Education' },
    { href: '/admin/publications', label: 'Publications' },
];

export const display = "font-['Bricolage_Grotesque',sans-serif]";

export default function AdminLayout({
    title,
    description,
    action,
    children,
}: {
    title: string;
    description: string;
    action?: ReactNode;
    children: ReactNode;
}) {
    const { url, props } = usePage<{ user: { name: string } | null }>();

    return (
        <div className="min-h-screen bg-[#E4E8E6] font-['Atkinson_Hyperlegible',sans-serif] text-[#18262B] antialiased">
            <Head title={`${title}, admin`} />

            <div className="mx-auto grid max-w-6xl gap-10 px-6 py-8 lg:grid-cols-[14rem_1fr]">
                <aside className="lg:sticky lg:top-8 lg:self-start">
                    <Link href="/admin" className={`${display} text-lg font-bold tracking-tight`}>
                        Portfolio admin
                    </Link>
                    <nav className="mt-6 flex gap-1 overflow-x-auto max-lg:-mx-6 max-lg:px-6 lg:flex-col">
                        {sections.map((section) => (
                            <Link
                                key={section.href}
                                href={section.href}
                                className={cn(
                                    'shrink-0 rounded-md px-3 py-2 text-sm whitespace-nowrap hover:bg-[#18262B]/5',
                                    url.startsWith(section.href.replace('/edit', '')) &&
                                        'bg-[#18262B] font-bold text-white hover:bg-[#18262B]',
                                )}
                            >
                                {section.label}
                            </Link>
                        ))}
                    </nav>
                    <div className="mt-6 space-y-1 border-t border-[#18262B]/15 pt-4 text-sm max-lg:flex max-lg:gap-4 max-lg:space-y-0">
                        <a
                            href="/"
                            target="_blank"
                            className="flex items-center gap-2 px-3 py-1.5 hover:text-[#2647D9]"
                        >
                            <ExternalLink className="size-4" /> View site
                        </a>
                        <button
                            type="button"
                            onClick={() => router.post('/admin/logout')}
                            className="flex items-center gap-2 px-3 py-1.5 hover:text-[#2647D9]"
                        >
                            <LogOut className="size-4" /> Log out{props.user ? ` ${props.user.name}` : ''}
                        </button>
                    </div>
                </aside>

                <main className="min-w-0">
                    <div className="flex flex-wrap items-end justify-between gap-4 border-b-2 border-[#18262B] pb-5">
                        <div>
                            <h1 className={`${display} text-3xl font-bold tracking-tight sm:text-4xl`}>{title}</h1>
                            <p className="mt-2 max-w-xl text-[#18262B]/70">{description}</p>
                        </div>
                        {action}
                    </div>
                    <div className="pt-6">{children}</div>
                </main>
            </div>

            <Toaster />
        </div>
    );
}
