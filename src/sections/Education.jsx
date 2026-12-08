import { useEffect, useState } from "react";
import { getEducation } from "../services/appServices";
import { GraduationCap } from "lucide-react";

function Education({ translation, language }) {
    const [edu, setEdu] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchDataEducation = async () => {
        try {
            const res = await getEducation();
            setEdu(res.education?.[language]);
        } catch (error) {
            console.log(error);
        } finally {
            setLoading(false);
        }
    }
    
    useEffect(() => {
        fetchDataEducation();
    }, [language]);
    console.log("EDUCATION:", edu);
    console.log("LANGUAGE:", language);
    console.log("EDU:", edu);
    console.log("IS ARRAY:", Array.isArray(edu));

    return (


        <section id="education" className="py-24 bg-[var(--bg)] relative">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

                {/* Section Header */}
                <div className="text-center max-w-3xl mx-auto mb-16 reveal">
                    <h2 className="section-title">
                        {translation?.education?.title || " "}
                    </h2>

                    <div className="w-20 h-1 mx-auto rounded-full bg-[var(--primary-color)] mt-3" />

                    <p className="text-base sm:text-lg text-[var(--text-muted)] mt-4">
                        {translation?.education?.description || " "}
                    </p>
                </div>

                {loading ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-pulse">

                        {[1, 2].map((item) => (
                            <div
                                key={item}
                                className="rounded-[var(--radius-lg)] border border-[var(--card-border)] bg-[var(--card-bg)] dark:bg-slate-800 dark:border-slate-700 p-7 shadow-[var(--shadow-sm)]"
                            >
                                {/* Header */}
                                <div className="flex items-center gap-4 mb-6">
                                    <div className="w-12 h-12 rounded-xl bg-[var(--surface-alt)] dark:bg-slate-700 dark:border-slate-600 shrink-0" />

                                    <div className="flex-1 space-y-2">
                                        <div className="h-5 w-36 rounded bg-[var(--surface-alt)] dark:bg-slate-700 dark:border-slate-600 " />
                                        <div className="h-3 w-24 rounded bg-[var(--surface-alt)] dark:bg-slate-700 dark:border-slate-600" />
                                    </div>
                                </div>

                                {/* Degree */}
                                <div className="space-y-2 mb-3">
                                    <div className="h-5 w-full rounded bg-[var(--surface-alt)] dark:bg-slate-700 dark:border-slate-600" />
                                    <div className="h-5 w-4/5 rounded bg-[var(--surface-alt)] dark:bg-slate-700 dark:border-slate-600" />
                                </div>

                                {/* Institution */}
                                <div className="h-4 w-3/5 rounded bg-[var(--primary-subtle)] mb-4" />

                                {/* Description */}
                                <div className="space-y-2 mb-6">
                                    <div className="h-3 w-full rounded bg-[var(--surface-alt)] dark:bg-slate-700 dark:border-slate-600" />
                                    <div className="h-3 w-full rounded bg-[var(--surface-alt)] dark:bg-slate-700 dark:border-slate-600" />
                                    <div className="h-3 w-4/5 rounded bg-[var(--surface-alt)] dark:bg-slate-700 dark:border-slate-600" />
                                </div>

                                {/* Academic Highlights */}
                                <div className="rounded-xl bg-[var(--surface-alt)] border border-[var(--card-border)] dark:bg-slate-700 dark:border-slate-600 p-3.5 space-y-3">
                                    <div className="h-4 w-36 rounded bg-[var(--card-border)] dark:bg-slate-800 dark:border-slate-800" />

                                    {[1, 2, 3, 4].map((highlight) => (
                                        <div key={highlight} className="flex gap-2 items-start">
                                            <div className="w-2 h-2 rounded-full bg-[var(--primary-subtle)] dark:bg-slate-800 dark:border-slate-800 mt-1 shrink-0" />
                                            <div className="h-3 flex-1 rounded bg-[var(--card-border)] dark:bg-slate-800 dark:border-slate-800" />
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}

                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        { edu.map((item) => (
                            <div className="group relative overflow-hidden rounded-[var(--radius-lg)] border bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 p-7 shadow-[var(--shadow-sm)] transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[var(--primary-color)] hover:shadow-[var(--shadow-md)]">
                                <div className="absolute top-0 left-0 right-0 h-[3px] bg-[var(--primary-color)] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                                <div className="flex items-center gap-4 mb-4">
                                    <div className="w-12 h-12 rounded-xl shrink-0 flex items-center justify-center bg-[var(--primary-subtle)] text-[var(--primary-color)] transition-colors duration-300">
                                        <GraduationCap className="w-6 h-6 " />
                                    </div>
                                    <div>
                                        <span className="inline-block px-2.5 py-0.5 rounded text-[11px] font-bold mb-1 bg-[var(--primary-subtle)] text-[var(--primary-color)] dark:bg-[var(--primary-color)] dark:text-[var(--surface)]">{item?.type || " "}</span>
                                        <p className="text-xs text-[var(--text-muted)] font-medium dark:text-white/80">{item?.period || " "}</p>
                                    </div>
                                </div>

                                <h3 className="text-xl font-bold text-[var(--text)] dark:text-white/80 mb-1">
                                    {item?.degree || " "}
                                </h3>

                                <p className="text-sm font-semibold text-[var(--primary-color)] mb-3">
                                    {item?.institution || " "}
                                </p>

                                <p className="text-xs sm:text-sm text-[var(--text-muted)] dark:text-white/80 leading-relaxed mb-4">
                                    {item?.description || " "}
                                </p>

                                <div className="p-3.5 rounded-xl bg-[var(--surface-alt)] dark:bg-slate-800 border border-[var(--card-border)] dark:border-slate-600 space-y-2">
                                    <p className="text-sm font-bold text-[var(--text)] dark:text-[var(--primary-color)]">{translation.education.highlights || " "}:</p>

                                    {item?.highlights.map((h, index) => (
                                        <p key={index} className="text-xs text-[var(--text-muted)] leading-relaxed dark:text-white/80">
                                            • {h}
                                        </p>
                                    ))}
                                    
                                </div>
                            </div>
                        )) }
                    </div>
                )}
            </div>
        </section>


    )
}

export default Education;