import type { ReactNode } from 'react';

import { cn } from '@/lib/utils';

export type FieldKind = 'text' | 'textarea' | 'lines' | 'tags' | 'url' | 'email' | 'number';

export type Field = {
    name: string;
    label: string;
    kind?: FieldKind;
    hint?: string;
    placeholder?: string;
    wide?: boolean;
    optional?: boolean;
};

export type Values = Record<string, string>;

const control =
    'w-full rounded-md border border-[#18262B]/25 bg-white/70 px-3 py-2 text-[15px] outline-none transition-colors placeholder:text-[#18262B]/35 focus:border-[#2647D9] focus:bg-white focus:ring-2 focus:ring-[#2647D9]/20 aria-invalid:border-red-600';

/** Turns stored values into the strings the inputs edit. */
export function toValues(fields: Field[], item: Record<string, unknown>): Values {
    return Object.fromEntries(
        fields.map((field) => {
            const value = item[field.name];
            if (Array.isArray(value)) return [field.name, value.join(field.kind === 'lines' ? '\n' : ', ')];
            return [field.name, typeof value === 'string' || typeof value === 'number' ? String(value) : ''];
        }),
    );
}

/** Turns edited strings back into the payload the server validates. */
export function toPayload(fields: Field[], values: Values): Record<string, unknown> {
    return Object.fromEntries(
        fields.map((field) => {
            const value = values[field.name] ?? '';
            switch (field.kind) {
                case 'lines':
                    return [field.name, clean(value.split('\n'))];
                case 'tags':
                    return [field.name, clean(value.split(','))];
                case 'number':
                    return [field.name, Number(value) || 0];
                default:
                    return [field.name, value.trim() === '' && field.optional ? null : value];
            }
        }),
    );
}

function clean(parts: string[]): string[] {
    return parts.map((part) => part.trim()).filter(Boolean);
}

/** Collects the errors for a field, including per-item list errors like points.2. */
export function errorFor(errors: Record<string, string>, name: string): string | undefined {
    const key = Object.keys(errors).find((k) => k === name || k.startsWith(`${name}.`));
    return key ? errors[key] : undefined;
}

export function FieldGrid({
    fields,
    values,
    errors,
    onChange,
    idPrefix,
}: {
    fields: Field[];
    values: Values;
    errors: Record<string, string>;
    onChange: (name: string, value: string) => void;
    idPrefix: string;
}) {
    return (
        <div className="grid gap-x-5 gap-y-4 sm:grid-cols-2">
            {fields.map((field) => {
                const id = `${idPrefix}-${field.name}`;
                const error = errorFor(errors, field.name);
                const shared = {
                    id,
                    name: field.name,
                    value: values[field.name] ?? '',
                    placeholder: field.placeholder,
                    'aria-invalid': error ? true : undefined,
                    'aria-describedby': error || field.hint ? `${id}-note` : undefined,
                    onChange: (e: { target: { value: string } }) => onChange(field.name, e.target.value),
                    className: control,
                };
                const multiline = field.kind === 'textarea' || field.kind === 'lines';

                return (
                    <Wrapper key={field.name} wide={field.wide || multiline}>
                        <label
                            htmlFor={id}
                            className="mb-1.5 flex items-baseline justify-between gap-3 text-sm font-bold"
                        >
                            {field.label}
                            {field.optional && <span className="font-normal text-[#18262B]/50">Optional</span>}
                        </label>
                        {multiline ? (
                            <textarea
                                {...shared}
                                rows={field.kind === 'lines' ? 5 : 3}
                                className={cn(control, 'resize-y leading-relaxed')}
                            />
                        ) : (
                            <input
                                {...shared}
                                type={
                                    field.kind === 'url'
                                        ? 'url'
                                        : field.kind === 'email'
                                          ? 'email'
                                          : field.kind === 'number'
                                            ? 'number'
                                            : 'text'
                                }
                                min={field.kind === 'number' ? 0 : undefined}
                            />
                        )}
                        {(error || field.hint) && (
                            <p
                                id={`${id}-note`}
                                className={cn('mt-1.5 text-sm', error ? 'text-red-700' : 'text-[#18262B]/55')}
                            >
                                {error ?? field.hint}
                            </p>
                        )}
                    </Wrapper>
                );
            })}
        </div>
    );
}

function Wrapper({ wide, children }: { wide?: boolean; children: ReactNode }) {
    return <div className={wide ? 'sm:col-span-2' : undefined}>{children}</div>;
}

export function PrimaryButton({ children, ...props }: React.ButtonHTMLAttributes<HTMLButtonElement>) {
    return (
        <button
            {...props}
            className="rounded-md bg-[#18262B] px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-[#2647D9] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2647D9] disabled:opacity-50"
        >
            {children}
        </button>
    );
}

export function QuietButton({ children, className, ...props }: React.ButtonHTMLAttributes<HTMLButtonElement>) {
    return (
        <button
            {...props}
            className={cn(
                'rounded-md px-3 py-2 text-sm font-bold transition-colors hover:bg-[#18262B]/5 focus-visible:outline-2 focus-visible:outline-[#2647D9] disabled:opacity-50',
                className,
            )}
        >
            {children}
        </button>
    );
}
