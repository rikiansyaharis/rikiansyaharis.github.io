import { motion } from "motion/react";
import * as Icons from "lucide-react";
import { getUser } from "../services/appServices";
import { useEffect, useState } from "react";
import {
  Reveal,
  RevealRight,
  Stagger,
  StaggerItem,
  HoverCard,
} from "../components/animations/Motion";

function About({ translation, language }) {
  const [user, setUser] = useState(null);

  const getUserData = async () => {
    try {
      const res = await getUser();
      setUser(res);
    } catch (error) {
      console.error("Failed to fetch user data:", error);
    }
  };

  useEffect(() => {
    getUserData();
  }, [language]);


  if (!user) return null;

  return (

    <section
      id="about"
      className="py-24 bg-[var(--surface-alt)] border-t border-[var(--card-border)] dark:border-none relative dark:bg-[var(--surface-dark)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-4 lg:px-8 relative z-10">

        {/* SECTION HEADER */}
        <Reveal className="max-w-3xl mb-16 text-center mx-auto">
          <h2 className="section-title">
            {translation?.about} {translation?.me}
          </h2>

          <div className="w-20 h-1 mx-auto rounded-full bg-[var(--primary-color)] mt-3" />

          <p className="text-base sm:text-lg text-[var(--text-muted)] dark:text-[var(--text-light)] mt-4">
            {user?.about?.[language]?.subtitle}
          </p>
        </Reveal>


        {/* MAIN GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">

          {/* LEFT COLUMN */}
          <div className="lg:col-span-7 space-y-5">

            {/* ABOUT DESCRIPTION */}
            <Reveal>
              <HoverCard>
                <div className="about-card p-6 sm:p-7 rounded-2xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 shadow-sm">

                  <div className="card-content">

                    <h3 className="text-xl sm:text-2xl font-bold leading-snug text-[var(--text)] dark:text-white max-w-2xl">
                      {user?.about?.[language]?.headline}{" "}
                      <span className="text-[var(--primary-color)]">
                        {user?.about?.[language]?.technology}
                      </span>
                    </h3>

                    <div className="mt-4 space-y-3">
                      {user?.about?.[language]?.description?.map((paragraph, index) => (
                        <p
                          key={index}
                          className="text-sm sm:text-[15px] leading-relaxed text-[var(--text-muted)] dark:text-[var(--text-light)]"
                        >
                          {paragraph}
                        </p>
                      ))}
                    </div>

                  </div>
                </div>
              </HoverCard>
            </Reveal>


            {/* INTERESTS CARD */}
            <Reveal delay={0.12}>
              <HoverCard>
                <div className="interest-card p-5 sm:p-6 rounded-2xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 shadow-sm">

                  <div className="card-content">

                    {/* HEADER */}
                    <div className="flex items-center gap-3 mb-5">

                      <div className="card-icon w-9 h-9">
                        <Icons.BookOpen className="w-4 h-4" />
                      </div>

                      <div>
                        <h4 className="text-sm font-bold text-[var(--text)] dark:text-white">
                          {user?.interests?.[language]?.title}
                        </h4>

                        <p className="text-xs text-[var(--text-muted)] dark:text-slate-400 mt-0.5">
                          {user?.interests?.[language]?.subtitle}
                        </p>
                      </div>

                    </div>


                    {/* INTEREST ITEMS */}
                    <Stagger
                      className="flex flex-wrap gap-2"
                      stagger={0.1}
                    >
                      {user?.interests?.[language]?.items?.map((item, index) => {
                        const Icon = Icons[item.icon] || Icons.CircleHelp;

                        return (
                          <StaggerItem key={index} y={10}>
                            <span className="interest-tag inline-flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium text-slate-700 dark:text-slate-300 bg-slate-50/90 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 cursor-default">
                              <Icon className="w-3.5 h-3.5 text-[var(--primary-color)] shrink-0" />
                              {item.name}
                            </span>
                          </StaggerItem>
                        );
                      })}
                    </Stagger>

                  </div>
                </div>
              </HoverCard>
            </Reveal>

          </div>


          {/* RIGHT COLUMN - PROFILE OVERVIEW */}
          <div className="lg:col-span-5">

            <RevealRight>
              <HoverCard>
                <div className="overview-card rounded-2xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 shadow-sm">

                  {/* PROFILE HEADER */}
                  <div className="overview-header px-5 py-5 sm:px-6 border-b border-slate-100 dark:border-slate-800">

                    <div className="overview-rings" />

                    <div className="card-content flex items-center justify-between gap-3">

                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--primary-color)]">
                          {user?.profileOverview?.[language]?.subtitle}
                        </p>

                        <h3 className="text-lg font-bold text-[var(--text)] dark:text-white mt-1">
                          {user?.profileOverview?.[language]?.title}
                        </h3>
                      </div>

                      <div className="card-icon w-10 h-10">
                        <Icons.Laptop className="w-5 h-5" />
                      </div>

                    </div>
                  </div>


                  {/* PROFILE INFORMATION */}
                  <div className="overview-body px-5 py-6 sm:px-6">

                    <div className="card-content">

                      {/* PROFILE ITEMS */}
                      <Stagger
                        className="space-y-6"
                        stagger={0.12}
                      >
                        {user?.profileOverview?.[language]?.items?.map((item, index) => {
                          const Icon = Icons[item.icon] || Icons.CircleHelp;

                          return (
                            <StaggerItem key={index} y={12}>

                              <div className="flex items-start gap-3.5 group">

                                {/* ICON */}
                                <div className="card-icon w-9 h-9 bg-slate-50 dark:bg-slate-800">
                                  <Icon className="w-4 h-4 text-[var(--primary-color)]" />
                                </div>

                                {/* INFORMATION */}
                                <div className="min-w-0 flex-1 pt-0.5">

                                  <p className="text-xs text-[var(--text-muted)] dark:text-slate-400 mb-1">
                                    {item.label}
                                  </p>

                                  <h4 className="text-sm font-semibold text-[var(--text)] dark:text-white leading-snug">
                                    {item.title}
                                  </h4>

                                  <p className="text-xs text-[var(--text-muted)] dark:text-slate-400 mt-1 leading-relaxed">
                                    {item.description}
                                  </p>

                                </div>

                              </div>

                            </StaggerItem>
                          );
                        })}
                      </Stagger>


                      {/* LOCATION & AVAILABILITY */}
                      <Reveal delay={0.15}>
                        <div className="mt-7 pt-5 border-t border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">

                          {/* LOCATION */}
                          <div className="flex items-center gap-2 text-xs text-[var(--text-muted)] dark:text-slate-400 min-w-0">
                            <Icons.MapPin className="w-4 h-4 shrink-0 text-[var(--primary-color)]" />

                            <span>
                              {user?.location?.[language]}
                            </span>
                          </div>

                          {/* AVAILABILITY */}
                          <div className="inline-flex items-center gap-2 text-xs font-medium text-emerald-600 dark:text-emerald-400 shrink-0">

                            <span className="relative flex w-2 h-2">
                              <span className="absolute inline-flex w-full h-full rounded-full bg-emerald-400 opacity-40" />
                              <span className="relative inline-flex w-2 h-2 rounded-full bg-emerald-500" />
                            </span>

                            {translation?.availability}

                          </div>

                        </div>
                      </Reveal>

                    </div>
                  </div>

                </div>
              </HoverCard>
            </RevealRight>

          </div>

        </div>
      </div>
    </section>

  )
}

export default About
