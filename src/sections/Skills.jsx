import { useEffect, useState } from "react";
import { getSkill } from "../services/appServices";
import {
  Code2,
  Cpu,
  Palette,
  Search
} from "lucide-react";


const categoryIcons = {
  "Programming": Code2,
  "Education & Tech": Cpu,
  "Design & Creative": Palette,
  "SEO & Optimization": Search
};


function Skills({ translation, language }) {
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    try {
      const res = await getSkill();
      setSkills(res.skills?.[language]);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchData();
  }, [language]);

  const skeleton = Array.from({ length: 4 }).map((_, index) => (
    <div
      key={index}
      className="flex flex-col justify-between rounded-2xl border border-[var(--card-border)] bg-[var(--card-bg)] p-6 shadow-sm animate-pulse"
    >
      <div>
        {/* Icon Skeleton */}
        <div className="mb-4 h-12 w-12 rounded-xl bg-[var(--surface-alt)]" />

        {/* Title Skeleton */}
        <div className="mb-3 h-5 w-2/3 rounded bg-[var(--surface-alt)]" />

        {/* Description Skeleton */}
        <div className="mb-2 h-3 w-full rounded bg-[var(--surface-alt)]" />
        <div className="mb-5 h-3 w-4/5 rounded bg-[var(--surface-alt)]" />

        {/* Skill List Skeleton */}
        <div className="space-y-2">
          {Array.from({ length: 5 }).map((_, i) => (
            <div
              key={i}
              className="flex items-center gap-2 rounded-xl border border-[var(--card-border)] bg-[var(--surface-alt)] p-2"
            >
              <div className="h-2 w-2 rounded-full bg-[var(--text-dim)] opacity-30" />
              <div
                className="h-3 rounded bg-[var(--text-dim)] opacity-20"
                style={{ width: `${65 + (i % 3) * 10}%` }}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Footer Skeleton */}
      <div className="mt-6 border-t border-[var(--card-border)] pt-4">
        <div className="h-3 w-3/4 rounded bg-[var(--surface-alt)]" />
      </div>
    </div>
  ));

  return (
    <>
      <section id="skills" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="text-center max-w-3xl mx-auto mb-16 reveal">
            <h2 className="section-title">
              {translation?.skills?.title || " "}
            </h2>

            <div className="w-20 h-1 mx-auto rounded-full bg-[var(--primary-color)] mt-3" />

            <p className="text-base sm:text-lg text-[var(--text-muted)] dark:text-[var(--text-light)] mt-4">
              {translation?.skills?.sortDesc || " "}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {loading ? (
              skeleton
            ) : (
              skills.map((item, index) => {
                const Icon =
                  categoryIcons[item.type] || Code2;

                return (
                  <div
                    key={item.type}
                    className="group flex flex-col justify-between rounded-2xl border border-[var(--card-border)] bg-[var(--card-bg)] p-6 shadow-[var(--shadow-sm)] transition-all duration-300 hover:-translate-y-1 hover:border-[var(--primary-color)] hover:shadow-[var(--shadow-md)] dark:border-slate-800 dark:bg-slate-900"
                  >
                    <div>
                      {/* Category Icon */}
                      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-[var(--primary-border)] bg-[var(--primary-subtle)] text-[var(--primary-color)] transition-transform duration-300 group-hover:scale-105">
                        <Icon size={24} />
                      </div>

                      {/* Category Title */}
                      <h3 className="mb-2 text-lg font-bold text-[var(--text)] dark:text-white">
                        {item.type}
                      </h3>

                      {/* Description */}
                      <p className="mb-5 text-xs leading-relaxed text-[var(--text-muted)] dark:text-slate-400">
                        {item.sortDesc}
                      </p>

                      {/* Skill List */}
                      <div className="space-y-2">
                        {item.skill?.map((skill, i) => (
                          <div
                            key={i}
                            className="flex items-center gap-2 rounded-xl border border-[var(--card-border)] bg-[var(--surface-alt)] p-2 text-xs font-semibold text-[var(--text)] transition-colors duration-200 hover:border-[var(--primary-border)] dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-200"
                          >
                            <span className="h-2 w-2 shrink-0 rounded-full bg-[var(--primary-color)]" />
                            <span>{skill}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Footer */}
                    <div className="mt-6 border-t border-[var(--card-border)] pt-4 text-[11px] font-medium text-[var(--text-muted)] dark:border-slate-700 dark:text-slate-400">
                      {item.type}
                    </div>
                  </div>
                );
              })
            )}
          </div>

        </div>
      </section>
    </>
  )
}

export default Skills
