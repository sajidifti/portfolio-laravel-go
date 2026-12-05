import { useForm } from '@inertiajs/react';

import { type Field, FieldGrid, PrimaryButton, toPayload, toValues } from '@/components/admin/fields';
import AdminLayout from '@/layouts/admin-layout';
import type { Profile as ProfileData } from '@/types/portfolio';

const fields: Field[] = [
    { name: 'name', label: 'Name' },
    { name: 'role', label: 'Job title', placeholder: 'Back-end Engineer' },
    { name: 'headline', label: 'Headline', kind: 'textarea', hint: 'The big line at the top of the site.' },
    { name: 'intro', label: 'Intro', kind: 'textarea', hint: 'The paragraph under the headline.' },
    {
        name: 'now',
        label: 'Current role',
        placeholder: 'Software Engineer at Banglalink',
        hint: 'Shown next to “Now”.',
    },
    { name: 'location', label: 'Based in', placeholder: 'Dhaka, Bangladesh' },
    {
        name: 'open_to',
        label: 'Open to',
        optional: true,
        hint: 'Leave empty to hide the availability badge.',
    },
    { name: 'email', label: 'Contact email', kind: 'email', hint: 'The large email address at the bottom.' },
    { name: 'footer', label: 'Footer note', kind: 'textarea', optional: true },
];

export default function Profile({ profile }: { profile: ProfileData }) {
    const form = useForm(toValues(fields, profile));
    form.transform((values) => toPayload(fields, values) as typeof values);

    return (
        <AdminLayout
            title="Profile & contact"
            description="Your name, the opening of the site, and how people reach you."
        >
            <form
                onSubmit={(e) => {
                    e.preventDefault();
                    form.put('/admin/profile', { preserveScroll: true });
                }}
                className="max-w-3xl space-y-6"
            >
                <FieldGrid
                    fields={fields}
                    values={form.data}
                    errors={form.errors as Record<string, string>}
                    onChange={(name, value) => form.setData(name, value)}
                    idPrefix="profile"
                />
                <div className="flex items-center gap-3 border-t border-[#18262B]/15 pt-5">
                    <PrimaryButton type="submit" disabled={form.processing}>
                        {form.processing ? 'Saving…' : 'Save profile'}
                    </PrimaryButton>
                    {form.isDirty && !form.processing && (
                        <span className="text-sm text-[#18262B]/60">Unsaved changes</span>
                    )}
                </div>
            </form>
        </AdminLayout>
    );
}
