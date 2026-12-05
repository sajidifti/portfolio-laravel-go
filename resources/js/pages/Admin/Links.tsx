import { useState } from 'react';

import type { Field } from '@/components/admin/fields';
import CollectionEditor, { AddButton } from '@/components/admin/collection-editor';
import AdminLayout from '@/layouts/admin-layout';
import type { Link } from '@/types/portfolio';

const fields: Field[] = [
    { name: 'label', label: 'Label', placeholder: 'GitHub' },
    { name: 'url', label: 'URL', kind: 'url', placeholder: 'https://github.com/you' },
];

export default function Links({ items }: { items: Link[] | null }) {
    const [adding, setAdding] = useState(false);

    return (
        <AdminLayout
            title="Social links"
            description="The links shown under your email at the bottom of the site."
            action={!adding && <AddButton noun="link" onClick={() => setAdding(true)} />}
        >
            <CollectionEditor
                url="/admin/links"
                noun="link"
                items={items ?? []}
                fields={fields}
                summary={(item) => ({ title: item.label, meta: item.url })}
                adding={adding}
                setAdding={setAdding}
            />
        </AdminLayout>
    );
}
