
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useUser } from "../context/UserContext";

function Preloader() {
    const { loading } = useUser();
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
                    key="preloader"
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0, scale: 1.02 }}
                    transition={{ duration: 0.6, ease: "easeInOut" }}
                    className="fixed inset-0 z-[99999] flex items-center justify-center bg-[var(--surface)]"
                >
                    {/* Animated Loader */}
                    <div className="relative flex items-center justify-center">

                        {/* Outer Ring */}
                        <motion.div
                            animate={{ rotate: 360 }}
                            transition={{
                                duration: 3,
                                repeat: Infinity,
                                ease: "linear",
                            }}
                            className="absolute w-24 h-24 sm:w-28 sm:h-28 rounded-full border border-[var(--primary-color)]/20 border-t-[var(--primary-color)]"
                        />

                        {/* Middle Ring */}
                        <motion.div
                            animate={{ rotate: -360 }}
                            transition={{
                                duration: 2,
                                repeat: Infinity,
                                ease: "linear",
                            }}
                            className="absolute w-16 h-16 sm:w-20 sm:h-20 rounded-full border-2 border-transparent border-b-[var(--primary-color)]/70 border-l-[var(--primary-color)]/30"
                        />

                        {/* Center Pulse */}
                        <motion.div
                            animate={{
                                scale: [1, 1.25, 1],
                                opacity: [0.7, 1, 0.7],
                            }}
                            transition={{
                                duration: 1.8,
                                repeat: Infinity,
                                ease: "easeInOut",
                            }}
                            className="w-5 h-5 rounded-full bg-[var(--primary-color)] shadow-[0_0_25px_var(--primary-color)]"
                        />

                    </div>

                    {/* Bottom Loading Indicator */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.3 }}
                        className="absolute bottom-16 flex gap-1.5"
                    >
                        {[0, 1, 2].map((item) => (
                            <motion.span
                                key={item}
                                animate={{
                                    opacity: [0.3, 1, 0.3],
                                    scale: [0.8, 1.2, 0.8],
                                }}
                                transition={{
                                    duration: 1,
                                    repeat: Infinity,
                                    delay: item * 0.2,
                                    ease: "easeInOut",
                                }}
                                className="w-1.5 h-1.5 rounded-full bg-[var(--primary-color)]"
                            />
                        ))}
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}

export default Preloader;
