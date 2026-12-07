import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useUser } from "../context/UserContext";

function Preloader() {
    const {user, loading} = useUser();
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        if (!loading) {
            const timer = setTimeout(() => {
                setIsLoading(false);
            }, 800);

            return () => clearTimeout(timer);
        }
    }, [loading]);

    return (
        <AnimatePresence>
            {isLoading && (
                <motion.div
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.6, ease: "easeInOut" }}
                    className="fixed inset-0 z-[99999] flex flex-col items-center justify-center bg-[var(--surface)]"
                >
                    {/* Logo / Initial */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="mb-8 text-center"
                    >
                        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-[var(--primary-color)]">
                            {user?.firstName || "Welcome"}{" "} <span className="text-slate-400">.</span>
                        </h1>

                        <p className="mt-3 text-sm tracking-[0.2em] uppercase text-slate-500 dark:text-slate-400">
                            Welcome to my portfolio
                        </p>
                    </motion.div>

                    {/* Loading Bar */}
                    <div className="w-40 sm:w-52 h-1 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                        <motion.div
                            initial={{ width: "0%" }}
                            animate={{ width: "100%" }}
                            transition={{
                                duration: 1.2,
                                ease: "easeInOut",
                            }}
                            className="h-full rounded-full bg-[var(--primary-color)]"
                        />
                    </div>

                    {/* Loading Text */}
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.3 }}
                        className="mt-4 text-xs text-slate-400"
                    >
                        Loading experience...
                    </motion.p>
                </motion.div>
            )}
        </AnimatePresence>
    );
}

export default Preloader;