"use client";

import { motion } from "motion/react";
import { Circle } from "lucide-react";
import { cn } from "../../lib/utils";


function ElegantShape({
    className,
    delay = 0,
    width = 400,
    height = 100,
    rotate = 0,
    gradient = "from-white/[0.08]",
}: {
    className?: string;
    delay?: number;
    width?: number;
    height?: number;
    rotate?: number;
    gradient?: string;
}) {
    return (
        <motion.div
            initial={{
                opacity: 0,
                y: -150,
                rotate: rotate - 15,
                scale: 0.8,
            }}
            animate={{
                opacity: 1,
                y: 0,
                rotate: rotate,
                scale: 1,
            }}
            transition={{
                duration: 2.4,
                delay,
                ease: [0.23, 0.86, 0.39, 0.96],
                opacity: { duration: 1.2 },
            }}
            className={cn("absolute", className)}
        >
            <motion.div
                animate={{
                    y: [0, 20, 0],
                    rotate: [0, 2, 0],
                    scale: [1, 1.05, 1],
                }}
                transition={{
                    duration: 12 + Math.random() * 5,
                    repeat: Number.POSITIVE_INFINITY,
                    ease: "easeInOut",
                    delay: Math.random() * 2,
                }}
                style={{
                    width,
                    height,
                }}
                className="relative"
            >
                <div
                    className={cn(
                        "absolute inset-0 rounded-full",
                        "bg-gradient-to-r to-transparent",
                        gradient,
                        "backdrop-blur-[2px] border-2 border-white/[0.15]",
                        "shadow-[0_8px_32px_0_rgba(255,255,255,0.1)]",
                        "after:absolute after:inset-0 after:rounded-full",
                        "after:bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.2),transparent_70%)]"
                    )}
                />
            </motion.div>
        </motion.div>
    );
}

const fadeUpVariants = {
    hidden: { opacity: 0, y: 30, filter: "blur(10px)" },
    visible: (i: number) => ({
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        transition: {
            duration: 1,
            delay: 0.5 + i * 0.15,
            ease: [0.25, 0.4, 0.25, 1],
        },
    }),
};

function HeroGeometric({
    badge = "Design Collective",
    title1 = "Elevate Your Digital Vision",
    title2 = "Crafting Exceptional Websites",
}: {
    badge?: string;
    title1?: string;
    title2?: string;
}) {

    return (
        <div className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-white dark:bg-[#030303] transition-colors duration-500">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/[0.15] via-transparent to-purple-500/[0.15] blur-3xl" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.1),transparent_50%)]" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(168,85,247,0.1),transparent_50%)]" />

            <div className="absolute inset-0 overflow-hidden">
                <ElegantShape
                    delay={0.3}
                    width={600}
                    height={140}
                    rotate={12}
                    gradient="from-blue-500/[0.2]"
                    className="left-[-10%] md:left-[-5%] top-[15%] md:top-[20%]"
                />

                <ElegantShape
                    delay={0.5}
                    width={500}
                    height={120}
                    rotate={-15}
                    gradient="from-purple-500/[0.2]"
                    className="right-[-5%] md:right-[0%] top-[70%] md:top-[75%]"
                />

                <ElegantShape
                    delay={0.4}
                    width={300}
                    height={80}
                    rotate={-8}
                    gradient="from-indigo-500/[0.2]"
                    className="left-[5%] md:left-[10%] bottom-[5%] md:bottom-[10%]"
                />

                <ElegantShape
                    delay={0.6}
                    width={200}
                    height={60}
                    rotate={20}
                    gradient="from-blue-600/[0.2]"
                    className="right-[15%] md:right-[20%] top-[10%] md:top-[15%]"
                />

                <ElegantShape
                    delay={0.7}
                    width={150}
                    height={40}
                    rotate={-25}
                    gradient="from-purple-600/[0.2]"
                    className="left-[20%] md:left-[25%] top-[5%] md:top-[10%]"
                />
            </div>

            <div className="relative z-10 container mx-auto px-4 md:px-6">
                <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-8">
                    <div className="max-w-3xl text-center lg:text-left">
                        <motion.div
                            custom={0}
                            variants={fadeUpVariants as any}
                            initial="hidden"
                            animate="visible"
                            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.03] border border-white/[0.08] mb-8 md:mb-12"
                        >
                            <Circle className="h-2 w-2 fill-blue-500/80" />
                            <span className="text-sm text-zinc-600 dark:text-white/60 tracking-wide">
                                {badge}
                            </span>
                        </motion.div>

                        <motion.div
                            custom={1}
                            variants={fadeUpVariants as any}
                            initial="hidden"
                            animate="visible"
                        >
                            <h1 className="text-4xl sm:text-6xl md:text-7xl xl:text-8xl font-bold mb-6 md:mb-8 tracking-tight">
                                <span className="bg-clip-text text-transparent bg-gradient-to-b from-zinc-900 to-zinc-700 dark:from-white dark:to-white/80">
                                    {title1}
                                </span>
                                <br />
                                <span
                                    className={cn(
                                        "bg-clip-text text-transparent bg-gradient-to-r from-blue-600 via-zinc-800 to-purple-600 dark:from-blue-300 dark:via-white/90 dark:to-purple-300 "
                                    )}
                                >
                                    {title2}
                                </span>
                            </h1>
                        </motion.div>

                        <motion.div
                            custom={2}
                            variants={fadeUpVariants as any}
                            initial="hidden"
                            animate="visible"
                        >
                            <p className="text-base sm:text-lg md:text-xl text-zinc-600 dark:text-white/40 mb-8 leading-relaxed font-light tracking-wide max-w-xl mx-auto lg:mx-0 px-4 lg:px-0">
                                Crafting exceptional digital experiences through
                                innovative design and cutting-edge technology.
                            </p>
                        </motion.div>
                    </div>

                    {/* 3D Floating Mockup */}
                    <motion.div
                      initial={{ opacity: 0, x: 100, rotateY: -30, rotateX: 15 }}
                      animate={{ opacity: 1, x: 0, rotateY: -20, rotateX: 10 }}
                      transition={{ duration: 1.5, delay: 0.8, ease: "easeOut" }}
                      className="hidden lg:block relative w-full max-w-[500px] perspective-[1000px]"
                    >
                      <div className="relative bg-zinc-50/50 dark:bg-white/[0.03] backdrop-blur-xl border border-zinc-200 dark:border-white/[0.1] rounded-[40px] p-8 shadow-[0_50px_100px_rgba(0,0,0,0.1)] dark:shadow-[0_50px_100px_rgba(0,0,0,0.5)] transform-style-3d">
                        <div className="flex gap-2 mb-6">
                            <div className="w-3 h-3 rounded-full bg-red-500/50" />
                            <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                            <div className="w-3 h-3 rounded-full bg-green-500/50" />
                        </div>
                        <div className="space-y-6">
                            <div className="h-8 bg-zinc-200 dark:bg-white/[0.05] rounded-xl w-3/4" />
                            <div className="grid grid-cols-3 gap-4">
                                <div className="h-24 bg-blue-500/20 rounded-2xl border border-blue-500/20" />
                                <div className="h-24 bg-purple-500/20 rounded-2xl border border-purple-500/20" />
                                <div className="h-24 bg-zinc-200 dark:bg-white/[0.05] rounded-2xl" />
                            </div>
                            <div className="h-4 bg-zinc-200 dark:bg-white/[0.05] rounded-lg w-full" />
                            <div className="h-4 bg-zinc-100 dark:bg-white/[0.05] rounded-lg w-5/6" />
                            <div className="h-4 bg-zinc-100 dark:bg-white/[0.05] rounded-lg w-4/6" />
                            
                            <div className="flex items-center gap-4 pt-4">
                                <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-blue-500 to-purple-500" />
                                <div className="space-y-2 flex-1">
                                    <div className="h-4 bg-zinc-200 dark:bg-white/10 rounded-lg w-1/3" />
                                    <div className="h-3 bg-zinc-100 dark:bg-white/5 rounded-lg w-1/2" />
                                </div>
                            </div>
                        </div>
                        
                        {/* Floating mini elements */}
                        <motion.div 
                          animate={{ y: [0, -10, 0] }} 
                          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                          className="absolute -right-8 top-1/4 w-24 h-24 bg-blue-500/30 rounded-2xl backdrop-blur-lg border border-white/10 z-20" 
                        />
                        <motion.div 
                          animate={{ y: [0, 10, 0] }} 
                          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                          className="absolute -left-12 bottom-1/4 w-32 h-16 bg-purple-500/30 rounded-2xl backdrop-blur-lg border border-white/10 z-20" 
                        />
                      </div>
                    </motion.div>
                </div>
            </div>

            <div className="absolute inset-0 bg-gradient-to-t from-white dark:from-[#030303] via-transparent to-white/80 dark:to-[#030303]/80 pointer-events-none" />
        </div>
    );
}

export { HeroGeometric }
