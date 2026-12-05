import { useState } from 'react';

import type { Field } from '@/components/admin/fields';
import CollectionEditor, { AddButton } from '@/components/admin/collection-editor';
import AdminLayout from '@/layouts/admin-layout';
import type { Project } from '@/types/portfolio';

const fields: Field[] = [
    { name: 'title', label: 'Title' },
    { name: 'url', label: 'URL', kind: 'url', optional: true },
    { name: 'description', label: 'Description', kind: 'textarea' },
    { name: 'tech', label: 'Tech used', kind: 'tags', wide: true, hint: 'Separate with commas.' },
];

export default function Projects({ items }: { items: Project[] | null }) {
    const [adding, setAdding] = useState(false);

    return (
        <AdminLayout
            title="Projects"
            description="Shown under “Things I’ve shipped”. Each row links to its URL."
            action={!adding && <AddButton noun="project" onClick={() => setAdding(true)} />}
        >
            <CollectionEditor
                url="/admin/projects"
                noun="project"
                items={items ?? []}
                fields={fields}
                summary={(item) => ({ title: item.title, meta: item.url ?? 'No link' })}
                adding={adding}
                setAdding={setAdding}
            />
        </AdminLayout>
    );
}
