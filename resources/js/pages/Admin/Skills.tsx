import { useState } from 'react';

import type { Field } from '@/components/admin/fields';
import CollectionEditor, { AddButton } from '@/components/admin/collection-editor';
import AdminLayout from '@/layouts/admin-layout';
import type { SkillGroup } from '@/types/portfolio';

const fields: Field[] = [
    { name: 'name', label: 'Group name', placeholder: 'Languages' },
    { name: 'items', label: 'Skills', kind: 'tags', hint: 'Separate with commas.' },
];

export default function Skills({ items }: { items: SkillGroup[] | null }) {
    const [adding, setAdding] = useState(false);

    return (
        <AdminLayout
            title="Skills"
            description="Groups shown under “What I work with”, such as Languages or Ops."
            action={!adding && <AddButton noun="skill group" onClick={() => setAdding(true)} />}
        >
            <CollectionEditor
                url="/admin/skill-groups"
                noun="skill group"
                items={items ?? []}
                fields={fields}
                summary={(item) => ({ title: item.name, meta: (item.items ?? []).join(', ') })}
                adding={adding}
                setAdding={setAdding}
            />
        </AdminLayout>
    );
}
