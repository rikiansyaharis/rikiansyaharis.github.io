import { useEffect, useState } from "react";
import { getExperience } from "../services/appServices";
import { motion, AnimatePresence } from "motion/react";

function Experience({ translation, language }) {
    const [experience, setExperience] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [visibleCount, setVisibleCount] = useState(3);

    const getExperienceData = async () => {
        try {
            const data = await getExperience();
            setExperience(data);
        } catch (error) {
            setError(error);
            console.log(error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        getExperienceData();
    }, []);

    return (
        <motion.div initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="py-20"
            id="experience"
        >
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

                <div className="max-w-3xl  mb-16 text-center mx-auto">
                    <h2 className="section-title">
                        {translation?.experience?.title}  {translation?.experience?.accent}
                    </h2>
                    <div className="w-20 h-1 mx-auto rounded-full bg-[var(--primary-color)] mt-3" />
                    <p className="mt-3 text-sm text-[var(--text-muted)] dark:text-[var(--text-light)]">
                        {translation?.experience?.sortDesc}
                    </p>
                </div>

                {loading && (

                    <div className="relative pl-8 sm:pl-10 border-l-2 border-slate-200 dark:border-slate-700 animate-pulse">

                        {/* Timeline Dot */}
                        <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-slate-300 dark:bg-slate-600" />

                        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8">

                            {/* Company & Date */}
                            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
                                <div className="space-y-3">
                                    <div className="h-6 w-40 bg-slate-200 dark:bg-slate-700 rounded" />
                                    <div className="h-4 w-28 bg-slate-200 dark:bg-slate-700 rounded" />
                                </div>

                                <div className="h-7 w-32 bg-slate-200 dark:bg-slate-700 rounded-full" />
                            </div>

                            {/* Description */}
                            <div className="space-y-2 mb-6">
                                <div className="h-4 w-full bg-slate-200 dark:bg-slate-700 rounded" />
                                <div className="h-4 w-5/6 bg-slate-200 dark:bg-slate-700 rounded" />
                            </div>

                            {/* Responsibilities */}
                            <div className="space-y-3 mb-6">
                                <div className="h-5 w-36 bg-slate-200 dark:bg-slate-700 rounded" />

                                {[1, 2, 3].map((item) => (
                                    <div
                                        key={item}
                                        className="h-4 w-full bg-slate-200 dark:bg-slate-700 rounded"
                                    />
                                ))}
                            </div>

                            {/* Technologies */}
                            <div className="space-y-3 mb-6">
                                <div className="h-5 w-28 bg-slate-200 dark:bg-slate-700 rounded" />

                                <div className="flex flex-wrap gap-2">
                                    {[1, 2, 3, 4].map((item) => (
                                        <div
                                            key={item}
                                            className="h-7 w-20 bg-slate-200 dark:bg-slate-700 rounded-full"
                                        />
                                    ))}
                                </div>
                            </div>

                            {/* Contribution */}
                            <div className="space-y-2">
                                <div className="h-5 w-32 bg-slate-200 dark:bg-slate-700 rounded" />
                                <div className="h-4 w-full bg-slate-200 dark:bg-slate-700 rounded" />
                                <div className="h-4 w-4/5 bg-slate-200 dark:bg-slate-700 rounded" />
                            </div>

                        </div>
                    </div>
                )}

                <AnimatePresence mode="popLayout">
                    <div className="relative border-l-2  border-[var(--primary-color)]/40 dark:border-[var(--surface-alt)]/40 ml-4 sm:ml-8 pl-6 sm:pl-10 space-y-12">

                        {!loading && experience.slice(0, visibleCount).map((exp, index) => {
                            return (
                                <motion.div
                                    key={exp.id}
                                    layout
                                    initial={{ opacity: 0, y: 25, scale: 0.98 }}
                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                    exit={{ opacity: 0, y: -15, scale: 0.98 }}
                                    transition={{
                                        duration: 0.4,
                                        ease: [0.22, 1, 0.36, 1],
                                    }}
                                    className="relative"
                                >
                                    <div className="absolute -left-[35px] sm:-left-[51px] top-1.5 w-5 h-5 rounded-full bg-[var(--primary-color)] border-4 border-[var(--border-subtle)]/80 dark:border-[var(--border-subtle)]/80"></div>

                                    <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 p-6 sm:p-7 shadow-sm hover-card-glow transition-all">
                                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                                            <div>
                                                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                                                    {exp?.position[language]}
                                                </h3>
                                                <p className="text-sm font-semibold text-[var(--primary-color)] dark:text-[var(--primary-color)]">
                                                    {exp?.company}
                                                </p>
                                            </div>

                                            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-[var(--primary-color)]/10 dark:bg-[var(--primary-color)]/80 text-[var(--primary-color)] dark:text-white w-fit">
                                                2024 — Sekarang
                                            </span>
                                        </div>

                                        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                                            Mengajar teknologi dan pemrograman kepada anak-anak dan remaja melalui pembelajaran interaktif berbasis proyek, dengan fokus pada Scratch, pengembangan game, web development, dan robotika.
                                        </p>

                                        <div className="space-y-2 mb-4">
                                            <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                                                Tanggung Jawab Utama:
                                            </p>

                                            <ul className="text-sm text-slate-600 dark:text-slate-300 space-y-1.5 list-disc list-inside">
                                                <li>
                                                    Mengajar dasar-dasar pemrograman menggunakan Scratch serta membimbing siswa dalam pengembangan game dan website.
                                                </li>
                                                <li>
                                                    Merancang dan melaksanakan kegiatan pembelajaran berbasis proyek untuk meningkatkan pemahaman teknologi dan logika pemrograman siswa.
                                                </li>
                                                <li>
                                                    Membimbing siswa dalam merancang, membuat, dan mengembangkan proyek robotika serta penerapan teknologi mikrokontroler.
                                                </li>
                                            </ul>
                                        </div>


                                        <div className="mb-4">
                                            <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                                                Teknologi & Tools:
                                            </p>

                                            <div className="flex flex-wrap gap-2">
                                                {[
                                                    "Scratch",
                                                    "Arduino Uno",
                                                    "Arduino IDE",
                                                    "C/C++",
                                                    "HTML",
                                                    "CSS",
                                                    "JavaScript",
                                                    "Game Development",
                                                    "Robotics"
                                                ].map((tech) => (
                                                    <span
                                                        key={tech}
                                                        className="inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700"
                                                    >
                                                        {tech}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>


                                        <div className="p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-100 dark:border-slate-800 text-xs text-slate-700 dark:text-slate-300">
                                            <span className="font-bold text-[var(--primary-color)] dark:text-[var(--primary-color)]">
                                                Kontribusi:
                                            </span>{" "}
                                            Berkontribusi dalam mengembangkan keterampilan teknologi, kreativitas, logika komputasional, dan kemampuan pemecahan masalah siswa melalui kegiatan pembelajaran praktis berbasis proyek.
                                        </div>
                                    </div>

                                </motion.div>
                            )
                        })}
                    </div>
                </AnimatePresence>

                {!loading && experience.length > 3 && (
                    <motion.div layout className="flex justify-center mt-10">
                        <motion.button
                            whileHover={{ scale: 1.04 }}
                            whileTap={{ scale: 0.96 }}
                            transition={{ duration: 0.2 }}
                            onClick={() => {
                                setVisibleCount((prev) =>
                                    prev >= experience.length
                                        ? 3
                                        : Math.min(prev + 3, experience.length)
                                );
                            }}
                            className="group flex items-center gap-2 px-6 py-3 rounded-xl border border-[var(--primary-color)]/30 text-[var(--primary-color)] hover:bg-[var(--primary-color)] hover:text-white transition-colors duration-300"
                        >
                            <span>
                                {visibleCount >= experience.length ? "Show Less" : "Show More"}
                            </span>
                            <motion.span
                                animate={{
                                    rotate: visibleCount >= experience.length ? 180 : 0,
                                }}
                                transition={{ duration: 0.3 }}
                            >
                                <icon name="chevron-down" size="18" />
                            </motion.span>
                        </motion.button>
                    </motion.div>
                )}
            </div>
        </motion.div>
    );
};

export default Experience;