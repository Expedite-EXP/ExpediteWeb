export type JobType = "Operations" | "Academic" | "Marketing";

export interface IJob {
    id: string;
    title: string;
    location: string;
    type: JobType;
    postedAt: string;
    description: string;
    tags: string[];
}

export const MOCK_JOBS: IJob[] = [
    {
        id: "1",
        title: "IT Associate",
        location: "Remote",
        type: "Operations",
        postedAt: "2026-03-01",
        description: "Build and maintain scalable applications.",
        tags: ["React", "Next.js", "TypeScript", "Python"]
    },
    {
        id: "2",
        title: "Academic Management Associate",
        location: "Remote",
        type: "Academic",
        postedAt: "2026-03-03",
        description: "Develop Expedite's Academic Material, Oversee Mentees and Mentors, and Ensure Expedite's Course Quality",
        tags: ["Excel"],
    },
    {
        id: "3",
        title: "Marketing Associate",
        location: "Remote",
        type: "Marketing",
        postedAt: "2026-02-28",
        description: "Create and market Expedite's promotional material.",
        tags: ["Excel", "Canva", "Design"],
    },
];
