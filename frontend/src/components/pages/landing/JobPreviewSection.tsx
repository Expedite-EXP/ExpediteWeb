import Link from "next/link";
import { MOCK_JOBS, JobType } from "@/dto/job.dto";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";

const typeBadgeVariant: Record<JobType, "orange" | "green" | "blue"> = {
    "Operations":  "blue",
    "Academic":  "green",
    "Marketing":   "orange",
};

export default function JobPreviewSection() {
    const jobs = MOCK_JOBS.slice(0, 3);

    return (
        <section className="bg-white py-24">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
                    <div className="flex flex-col gap-2">
                        <span className="text-orange-600 text-sm font-semibold uppercase tracking-widest">
                            Start Your Journey
                        </span>
                        <h2 className="text-4xl font-extrabold text-gray-900 tracking-tight">
                            Launch your career today
                        </h2>
                        <p className="text-gray-500 max-w-md">
                            Browse curated opportunities from our 120+ partner companies across Indonesia and beyond.
                        </p>
                    </div>
                    <Button href="/jobs" variant="ghost" size="md">
                        View all jobs →
                    </Button>
                </div>

                <div className="flex flex-col gap-4">
                    {jobs.map((job) => (
                        <Link
                            key={job.id}
                            href={`/jobs/${job.id}`}
                            className="group flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white border border-gray-100 rounded-2xl p-6 hover:border-orange-200 hover:shadow-md transition-all duration-200"
                        >
                            <div className="flex items-center gap-4">
                                <div className="flex flex-col gap-1">
                                    <span className="font-bold text-gray-900 group-hover:text-orange-600 transition-colors duration-200">
                                        {job.title}
                                    </span>
                                    <span className="text-sm text-gray-500">
                                        {job.location}
                                    </span>

                                    <div className="flex flex-wrap gap-2 mt-1">
                                        {job.tags.map((tag) => (
                                            <span
                                                key={tag}
                                                className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-md font-medium"
                                            >
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            <div className="flex items-center gap-3 shrink-0">
                                <Badge
                                    label={job.type.replace("-", " ")}
                                    variant={typeBadgeVariant[job.type]}
                                />
                                <span className="text-gray-300 group-hover:text-orange-500 group-hover:translate-x-1 transition-all duration-200 text-lg">
                                    →
                                </span>
                            </div>
                        </Link>
                    ))}
                </div>

                <div className="mt-10 text-center">
                    <Button href="/jobs" variant="primary" size="lg">
                        Browse All Opportunities
                    </Button>
                </div>
            </div>
        </section>
    );
}
