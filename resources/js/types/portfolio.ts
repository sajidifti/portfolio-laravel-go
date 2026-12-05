export type Profile = {
    id: number;
    name: string;
    role: string;
    location: string;
    email: string;
    headline: string;
    intro: string;
    now: string;
    open_to: string | null;
    footer: string | null;
};

type Row = { id: number; position: number };

export type Link = Row & { label: string; url: string };

export type Experience = Row & {
    company: string;
    role: string;
    note: string | null;
    period: string;
    points: string[] | null;
    tech: string[] | null;
};

export type Project = Row & { title: string; description: string; url: string | null; tech: string[] | null };

export type SkillGroup = Row & { name: string; items: string[] | null };

export type Degree = Row & { title: string; school: string; period: string; grade: string | null };

export type Publication = Row & { title: string; venue: string; url: string | null };
