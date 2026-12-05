import { router, useForm } from '@inertiajs/react';
import { ChevronDown, Plus } from 'lucide-react';
import { useState } from 'react';

import { display } from '@/layouts/admin-layout';
import { cn } from '@/lib/utils';

import { type Field, FieldGrid, PrimaryButton, QuietButton, toPayload, toValues } from './fields';

type Item = { id: number; position: number } & Record<string, unknown>;

type Props<T extends Item> = {
    url: string;
    noun: string;
    items: T[];
    fields: Field[];
    summary: (item: T) => { title: string; meta?: string };
};

const position: Field = {
    name: 'position',
    label: 'Order',
    kind: 'number',
    hint: 'Lower numbers show first.',
};

/** Lists a resource's rows, each expanding into its own edit form, with a form to add another. */
export default function CollectionEditor<T extends Item>({
    url,
    noun,
    items,
    fields,
    summary,
    adding,
    setAdding,
}: Props<T> & { adding: boolean; setAdding: (adding: boolean) => void }) {
    const all = [...fields, position];
    const nextPosition = Math.max(0, ...items.map((item) => item.position)) + 1;

    return (
        <div className="space-y-3">
            {adding && (
                <ItemForm
                    key="new"
                    fields={all}
                    initial={{ position: nextPosition } as Record<string, unknown>}
                    action={url}
                    method="post"
                    submitLabel={`Add ${noun}`}
                    idPrefix="new"
                    onDone={() => setAdding(false)}
                    onCancel={() => setAdding(false)}
                    heading={`New ${noun}`}
                />
            )}

            {items.length === 0 && !adding && (
                <div className="rounded-lg border-2 border-dashed border-[#18262B]/20 px-6 py-12 text-center">
                    <p className="text-[#18262B]/70">Nothing here yet, so this section is hidden on the site.</p>
                    <div className="mt-4">
                        <PrimaryButton onClick={() => setAdding(true)}>Add {noun}</PrimaryButton>
                    </div>
                </div>
            )}

            {items.map((item) => (
                <Row key={item.id} item={item} url={url} noun={noun} fields={all} summary={summary(item)} />
            ))}
        </div>
    );
}

export function AddButton({ noun, onClick }: { noun: string; onClick: () => void }) {
    return (
        <PrimaryButton onClick={onClick}>
            <span className="flex items-center gap-1.5">
                <Plus className="size-4" /> Add {noun}
            </span>
        </PrimaryButton>
    );
}

function Row<T extends Item>({
    item,
    url,
    noun,
    fields,
    summary,
}: {
    item: T;
    url: string;
    noun: string;
    fields: Field[];
    summary: { title: string; meta?: string };
}) {
    const [open, setOpen] = useState(false);

    const destroy = () => {
        if (!window.confirm(`Delete “${summary.title}”? This can’t be undone.`)) return;
        router.delete(`${url}/${item.id}`, { preserveScroll: true });
    };

    return (
        <div
            className={cn(
                'rounded-lg border border-[#18262B]/15 bg-white/45',
                open && 'border-[#18262B]/40 bg-white/70',
            )}
        >
            <button
                type="button"
                aria-expanded={open}
                onClick={() => setOpen(!open)}
                className="flex w-full items-center gap-4 px-5 py-4 text-left focus-visible:outline-2 focus-visible:outline-[#2647D9]"
            >
                <span className="w-6 shrink-0 text-sm text-[#18262B]/45 tabular-nums">{item.position}</span>
                <span className="min-w-0 flex-1">
                    <span className={`${display} block truncate text-lg font-bold`}>{summary.title}</span>
                    {summary.meta && <span className="block truncate text-sm text-[#18262B]/60">{summary.meta}</span>}
                </span>
                <ChevronDown className={cn('size-5 shrink-0 transition-transform', open && 'rotate-180')} />
            </button>

            {open && (
                <div className="border-t border-[#18262B]/15 px-5 pt-5 pb-5">
                    <ItemForm
                        fields={fields}
                        initial={item}
                        action={`${url}/${item.id}`}
                        method="put"
                        submitLabel="Save changes"
                        idPrefix={`item-${item.id}`}
                        extra={
                            <QuietButton type="button" onClick={destroy} className="text-red-700 hover:bg-red-700/10">
                                Delete {noun}
                            </QuietButton>
                        }
                    />
                </div>
            )}
        </div>
    );
}

function ItemForm({
    fields,
    initial,
    action,
    method,
    submitLabel,
    idPrefix,
    heading,
    extra,
    onDone,
    onCancel,
}: {
    fields: Field[];
    initial: Record<string, unknown>;
    action: string;
    method: 'post' | 'put';
    submitLabel: string;
    idPrefix: string;
    heading?: string;
    extra?: React.ReactNode;
    onDone?: () => void;
    onCancel?: () => void;
}) {
    const form = useForm(toValues(fields, initial));
    form.transform((values) => toPayload(fields, values) as typeof values);

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        form.submit(method, action, { preserveScroll: true, onSuccess: () => onDone?.() });
    };

    const body = (
        <form onSubmit={submit} className="space-y-5">
            <FieldGrid
                fields={fields}
                values={form.data}
                errors={form.errors as Record<string, string>}
                onChange={(name, value) => form.setData(name, value)}
                idPrefix={idPrefix}
            />
            <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                    <PrimaryButton type="submit" disabled={form.processing}>
                        {form.processing ? 'Saving…' : submitLabel}
                    </PrimaryButton>
                    {onCancel && (
                        <QuietButton type="button" onClick={onCancel}>
                            Cancel
                        </QuietButton>
                    )}
                    {form.recentlySuccessful && <span className="text-sm text-[#2E8F62]">Saved</span>}
                </div>
                {extra}
            </div>
        </form>
    );

    if (!heading) return body;

    return (
        <div className="rounded-lg border-2 border-[#2647D9] bg-white/80 p-5">
            <h2 className={`${display} mb-4 text-xl font-bold`}>{heading}</h2>
            {body}
        </div>
    );
}
