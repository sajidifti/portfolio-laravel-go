import { useState } from 'react';

import type { Field } from '@/components/admin/fields';
import CollectionEditor, { AddButton } from '@/components/admin/collection-editor';
import AdminLayout from '@/layouts/admin-layout';
import type { Publication } from '@/types/portfolio';

const fields: Field[] = [
    { name: 'title', label: 'Title', wide: true },
    { name: 'venue', label: 'Venue', placeholder: 'ICIPCN 2023, Springer' },
    { name: 'url', label: 'URL', kind: 'url', optional: true, placeholder: 'https://doi.org/…' },
];

export default function Publications({ items }: { items: Publication[] | null }) {
    const [adding, setAdding] = useState(false);

    return (
        <AdminLayout
            title="Publications"
            description="Papers shown under “Published”."
            action={!adding && <AddButton noun="publication" onClick={() => setAdding(true)} />}
        >
            <CollectionEditor
                url="/admin/publications"
                noun="publication"
                items={items ?? []}
                fields={fields}
                summary={(item) => ({ title: item.title, meta: item.venue })}
                adding={adding}
                setAdding={setAdding}
            />
        </AdminLayout>
    );
}
