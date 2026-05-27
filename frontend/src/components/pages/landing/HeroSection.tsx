import Button from "@/components/ui/Button";
import { User, CheckCircle2 } from "lucide-react";

export default function HeroSection() {
    return (
        <section className="relative bg-white overflow-hidden" style={{ minHeight: "calc(1vh - 64px)" }}>
            <div className="absolute top-[-120px] right-[-120px] w-[600px] h-[600px] bg-orange-500/10 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-[-80px] left-[-80px] w-[450px] h-[450px] bg-orange-300/10 rounded-full blur-[100px] pointer-events-none" />

            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
                <div className="grid lg:grid-cols-2 gap-16 items-center py-20 w-full">

                    <div className="flex flex-col gap-7">
                        <span className="inline-flex items-center gap-2 w-fit bg-orange-100 border border-orange-200 text-orange-600 text-sm font-semibold px-4 py-1.5 rounded-full">
                            <span className="w-2 h-2 bg-orange-500 rounded-full animate-pulse" />
                            Earlier Opportunity, Faster Growth
                        </span>

                        <h1 className="text-5xl sm:text-6xl lg:text-[64px] font-extrabold text-gray-900 leading-[1.08] tracking-tight">
                            Launch Your Career{" "}
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-amber-400">
                                Before Graduation
                            </span>
                        </h1>

                        <p className="text-lg text-gray-600 leading-relaxed max-w-lg">
                            Expedite connects ambitious college students with Indonesia's top companies.
                            Get mentored, apply faster, and land your dream job while still studying.
                        </p>

                        <div className="flex flex-wrap gap-4 pt-2">
                            <Button href="/admissions" variant="primary" size="lg">
                                Become a Mentee
                            </Button>
                            <Button href="/admissions" variant="ghost" size="lg">
                                Grow with Us →
                            </Button>
                        </div>

                    </div>

                    <div className="hidden lg:flex flex-col gap-4">
                        {/* <div className="bg-gray-50 border border-gray-100 rounded-2xl p-6 flex flex-col gap-5">
                            <div className="flex items-center justify-between">
                                <span className="text-gray-500 text-sm font-medium">Open Positions</span>
                                <span className="bg-emerald-100 text-emerald-600 text-xs font-semibold px-2.5 py-1 rounded-full">↑ 12% this week</span>
                            </div>
                            <p className="text-5xl font-extrabold text-gray-900">500<span className="text-orange-500">+</span></p>
                            <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                                <div className="h-full w-3/4 bg-gradient-to-r from-orange-500 to-amber-400 rounded-full" />
                            </div>
                        </div> */}

                        {/* <div className="bg-gray-50 border border-gray-100 rounded-2xl p-6 flex flex-col gap-4">
                            <span className="text-gray-500 text-sm font-semibold">Recent Placements</span>
                            {[
                                { name: "Sarah W.", role: "Business Analyst", company: "Unilever", color: "bg-blue-500" },
                                { name: "Raka P.",  role: "Software Engineer", company: "GoTo Financial", color: "bg-purple-500" },
                                { name: "Dina M.",  role: "Data Analyst", company: "Bank BRI", color: "bg-emerald-500" },
                            ].map((p) => (
                                <div key={p.name} className="flex items-center gap-3">
                                    <div className={`w-8 h-8 ${p.color} rounded-full flex items-center justify-center text-white shrink-0`}>
                                        <User className="w-4 h-4" strokeWidth={2.5} />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <p className="text-gray-900 text-sm font-semibold truncate">{p.name}</p>
                                        <p className="text-gray-400 text-xs truncate">{p.role} · {p.company}</p>
                                    </div>
                                    <span className="text-emerald-500 text-xs font-bold shrink-0 flex items-center">
                                        <CheckCircle2 className="w-3.5 h-3.5" strokeWidth={3} />
                                    </span>
                                </div>
                            ))}
                        </div> */}

                        {/* <div className="grid grid-cols-3 gap-3">
                            {[
                                { value: "2K+",  label: "Placed" },
                                { value: "120+", label: "Partners" },
                                { value: "94%",  label: "Success" },
                            ].map((s) => (
                                <div key={s.label} className="bg-gray-50 border border-gray-100 rounded-xl p-4 text-center">
                                    <p className="text-2xl font-extrabold text-orange-500">{s.value}</p>
                                    <p className="text-gray-400 text-xs mt-1">{s.label}</p>
                                </div>
                            ))}
                        </div> */}
                    </div>

                </div>
            </div>
        </section>
    );
}
