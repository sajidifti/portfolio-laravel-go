import { useState } from 'react';

import type { Field } from '@/components/admin/fields';
import CollectionEditor, { AddButton } from '@/components/admin/collection-editor';
import AdminLayout from '@/layouts/admin-layout';
import type { Degree } from '@/types/portfolio';

const fields: Field[] = [
    { name: 'title', label: 'Degree', placeholder: 'MS in Computer Science' },
    { name: 'school', label: 'School' },
    { name: 'period', label: 'Years', placeholder: '2020 — 2023' },
    { name: 'grade', label: 'Grade', optional: true, placeholder: 'CGPA 3.53' },
];

export default function Education({ items }: { items: Degree[] | null }) {
    const [adding, setAdding] = useState(false);

    return (
        <AdminLayout
            title="Education"
            description="Shown under “Studied”."
            action={!adding && <AddButton noun="degree" onClick={() => setAdding(true)} />}
        >
            <CollectionEditor
                url="/admin/degrees"
                noun="degree"
                items={items ?? []}
                fields={fields}
                summary={(item) => ({ title: item.title, meta: `${item.school}, ${item.period}` })}
                adding={adding}
                setAdding={setAdding}
            />
        </AdminLayout>
    );
}
