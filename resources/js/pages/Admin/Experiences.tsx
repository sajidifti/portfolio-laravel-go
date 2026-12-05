import { useState } from 'react';

import type { Field } from '@/components/admin/fields';
import CollectionEditor, { AddButton } from '@/components/admin/collection-editor';
import AdminLayout from '@/layouts/admin-layout';
import type { Experience } from '@/types/portfolio';

const fields: Field[] = [
    { name: 'company', label: 'Company' },
    { name: 'role', label: 'Job title' },
    { name: 'period', label: 'Dates', placeholder: 'Jan 2026 — Present' },
    { name: 'note', label: 'Note', optional: true, placeholder: 'via Frontdesk Bangladesh' },
    { name: 'points', label: 'What you did', kind: 'lines', hint: 'One point per line.' },
    { name: 'tech', label: 'Tech used', kind: 'tags', wide: true, hint: 'Separate with commas.' },
];

export default function Experiences({ items }: { items: Experience[] | null }) {
    const [adding, setAdding] = useState(false);

    return (
        <AdminLayout
            title="Experience"
            description="Jobs listed under “Where I’ve worked”. Order 1 shows first."
            action={!adding && <AddButton noun="role" onClick={() => setAdding(true)} />}
        >
            <CollectionEditor
                url="/admin/experiences"
                noun="role"
                items={items ?? []}
                fields={fields}
                summary={(item) => ({ title: item.company, meta: `${item.role}, ${item.period}` })}
                adding={adding}
                setAdding={setAdding}
            />
        </AdminLayout>
    );
}
