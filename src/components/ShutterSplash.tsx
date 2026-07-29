import { useEffect, useState } from "react";
import { motion, AnimatePresence, type Variants } from "motion/react";

/**
 * ShutterSplash
 * A grid of color blocks that shutters open from the center on mount —
 * top row slides up, bottom row slides down, staggered left to right.
 *
 * Usage:
 *   <ShutterSplash onComplete={() => console.log("done")} />
 */

interface ShutterSplashProps {
    /** Number of vertical columns in the shutter grid */
    columns?: number;
    /** Block color */
    color?: string;
    /** How long each block takes to slide away (seconds) */
    duration?: number;
    /** Delay before the shutter starts opening (seconds) */
    openDelay?: number;
    /** Stagger between each column (seconds) */
    stagger?: number;
    /** Called once the splash has fully animated out and unmounted */
    onComplete?: () => void;
}

const EASE = [0.96, -0.02, 0.38, 1.01] as const;

function ShutterSplash({
                                          columns = 5,
                                          color = "#75C5DE",
                                          duration = 1,
                                          openDelay = 0,
                                          stagger = 0.05,
                                          onComplete,
                                      }: ShutterSplashProps) {
    const [visible, setVisible] = useState(true);

    // Total time before we unmount: last column's delay + its animation duration
    const totalTime = openDelay + (columns - 1) * stagger + duration;

    useEffect(() => {
        const timer = setTimeout(() => {
            setVisible(false);
            onComplete?.();
        }, totalTime * 1000);
        return () => clearTimeout(timer);
    }, [totalTime, onComplete]);

    const topVariants: Variants = {
        initial: { y: "0%" },
        animate: (i: number) => ({
            y: "-100%",
            transition: {
                duration,
                delay: openDelay + i * stagger,
                ease: EASE,
            },
        }),
    };

    const bottomVariants: Variants = {
        initial: { y: "0%" },
        animate: (i: number) => ({
            y: "100%",
            transition: {
                duration,
                delay: openDelay + i * stagger,
                ease: EASE,
            },
        }),
    };

    return (
        <AnimatePresence>
            {visible && (
                <motion.div
                    className="fixed inset-0 z-[9999] flex flex-col overflow-hidden pointer-events-none"
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                >
                    {/* Top row */}
                    <div className="flex h-1/2 w-full">
                        {Array.from({ length: columns }).map((_, i) => (
                            <motion.div
                                key={`top-${i}`}
                                className="h-full"
                                style={{ width: `${100 / columns}%`, background: color }}
                                custom={i}
                                initial="initial"
                                animate="animate"
                                variants={topVariants}
                            />
                        ))}
                    </div>
                    {/* Bottom row */}
                    <div className="flex h-1/2 w-full">
                        {Array.from({ length: columns }).map((_, i) => (
                            <motion.div
                                key={`bottom-${i}`}
                                className="h-full"
                                style={{ width: `${100 / columns}%`, background: color }}
                                custom={i}
                                initial="initial"
                                animate="animate"
                                variants={bottomVariants}
                            />
                        ))}
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}

export default ShutterSplash;